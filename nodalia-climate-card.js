/* Generated from src/cards/climate. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.6";

  // src/cards/climate/climate-constants.ts
  var CARD_TAG = "nodalia-climate-card";
  var EDITOR_TAG = "nodalia-climate-card-editor";
  var SETPOINT_SCHEDULE_DAY_ORDER = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var SETPOINT_SCHEDULE_MINUTES_PER_DAY = 24 * 60;
  var SCHEDULE_TIMELINE_SNAP_MINUTES = 5;
  var SCHEDULE_MIN_BLOCK_MINUTES = 15;
  var SCHEDULE_BLOCK_DRAG_THRESHOLD_PX = 6;
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var DIAL_START_ANGLE = 135;
  var DIAL_END_ANGLE = 405;
  var DIAL_SWEEP = DIAL_END_ANGLE - DIAL_START_ANGLE;
  var DIAL_VIEWBOX_SIZE = 240;
  var DIAL_CIRCLE_RADIUS = 86;
  var DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_CIRCLE_RADIUS;
  var DIAL_VISIBLE_LENGTH = DIAL_CIRCUMFERENCE * (DIAL_SWEEP / 360);
  var DIAL_HIDDEN_LENGTH = DIAL_CIRCUMFERENCE - DIAL_VISIBLE_LENGTH;
  var RANGE_THUMB_DRAG_THRESHOLD_PX = 8;
  var STEP_BUTTON_COMMIT_DEBOUNCE = 160;
  var DRAFT_CONFIRMATION_TIMEOUT = 4200;
  var DRAFT_CONFIRMATION_RETRY_LIMIT = 1;
  var ENGINE_OVERRIDE_HOLD_HOURS = 2;
  var ENGINE_OVERRIDE_REFRESH_MS = 3e4;
  var LEGACY_CLIMATE_ICON_OFF_COLORS = [
    "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))",
    "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))"
  ];
  var LEGACY_CLIMATE_DIAL_OFF_COLOR = "rgba(255, 255, 255, 0.28)";
  var LEGACY_CLIMATE_DIAL_TRACK_COLOR = "color-mix(in srgb, var(--primary-text-color) 24%, var(--ha-card-background))";
  var LEGACY_CLIMATE_DIAL_BACKGROUND = "color-mix(in srgb, var(--primary-text-color) 2%, transparent)";

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/climate/climate-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var compactConfig = utils.compactConfig.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var setByPath = utils.setByPath.bind(utils);
  var deleteByPath = utils.deleteByPath.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var fireEvent = utils.fireEvent.bind(utils);
  var normalizeTextKey = utils.normalizeTextKey.bind(utils);

  // src/shared/numeric-values.ts
  var numberFormatters = /* @__PURE__ */ new Map();
  var FORMATTED_RESULT_LIMIT = 256;
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }
  function formatFiniteNumericValue(value, decimals = 0, locale = void 0) {
    const numeric = parseFiniteNumericValue(value);
    if (numeric === null) {
      return "--";
    }
    const digits = Number.isFinite(decimals) ? Math.min(20, Math.max(0, Math.floor(decimals))) : 0;
    const key = `${locale ?? ""}|${digits}`;
    let cached = numberFormatters.get(key);
    if (!cached) {
      cached = {
        formatter: new Intl.NumberFormat(locale, {
          minimumFractionDigits: digits,
          maximumFractionDigits: digits
        }),
        results: /* @__PURE__ */ new Map()
      };
      if (numberFormatters.size >= 64) {
        const oldest = numberFormatters.keys().next().value;
        if (oldest !== void 0) numberFormatters.delete(oldest);
      }
      numberFormatters.set(key, cached);
    }
    const negativeZero = Object.is(numeric, -0);
    const remembered = negativeZero ? void 0 : cached.results.get(numeric);
    if (remembered !== void 0) return remembered;
    const text = cached.formatter.format(numeric);
    if (!negativeZero) {
      if (cached.results.size >= FORMATTED_RESULT_LIMIT) cached.results.clear();
      cached.results.set(numeric, text);
    }
    return text;
  }

  // src/cards/climate/climate-schedule.ts
  function createSetpointScheduleSlotId() {
    return `slot_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }
  function parseScheduleClockMinutes(value) {
    const raw = String(value ?? "").trim();
    const match = raw.match(/^(\d{1,2}):(\d{2})$/);
    if (!match) {
      return null;
    }
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    if (!Number.isFinite(hours) || !Number.isFinite(minutes) || hours > 23 || minutes > 59) {
      return null;
    }
    return hours * 60 + minutes;
  }
  function formatScheduleClockMinutes(totalMinutes) {
    const safe = clamp(Math.round(Number(totalMinutes) || 0), 0, SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1);
    const hours = Math.floor(safe / 60);
    const minutes = safe % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  }
  function normalizeSetpointScheduleDay(value) {
    const key = String(value ?? "").trim().toLowerCase();
    if (key === "mon" || key === "tue" || key === "wed" || key === "thu" || key === "fri" || key === "sat" || key === "sun") return key;
    const numeric = Number(value);
    if (Number.isFinite(numeric)) {
      const byIndex = SETPOINT_SCHEDULE_DAY_ORDER[numeric];
      if (byIndex) {
        return byIndex;
      }
      const jsMap = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
      if (numeric >= 0 && numeric <= 6 && jsMap[numeric]) {
        return jsMap[numeric] ?? "mon";
      }
    }
    return "mon";
  }
  function normalizeSetpointScheduleSlot(rawSlot, index = 0) {
    const source = isObject(rawSlot) ? rawSlot : {};
    const startMinutes = parseScheduleClockMinutes(source.start) ?? 7 * 60;
    let endMinutes = parseScheduleClockMinutes(source.end) ?? 22 * 60;
    if (endMinutes <= startMinutes) {
      endMinutes = Math.min(startMinutes + 60, SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1);
    }
    const temperature = parseFiniteNumericValue(source.temperature);
    const normalized = {
      id: String(source.id || "").trim() || createSetpointScheduleSlotId(),
      day: normalizeSetpointScheduleDay(source.day ?? SETPOINT_SCHEDULE_DAY_ORDER[index % 7]),
      start: formatScheduleClockMinutes(startMinutes),
      end: formatScheduleClockMinutes(endMinutes),
      temperature: temperature !== null ? temperature : 21,
      enabled: source.enabled !== false
    };
    const hvacMode = String(source.hvac_mode || "").trim().toLowerCase();
    if (["off", "heat", "cool", "heat_cool", "auto", "dry", "fan_only"].includes(hvacMode)) {
      normalized.hvac_mode = hvacMode;
    }
    const fanMode = String(source.fan_mode || "").trim();
    const presetMode = String(source.preset_mode || "").trim();
    if (fanMode) normalized.fan_mode = fanMode;
    if (presetMode) normalized.preset_mode = presetMode;
    const targetLow = parseFiniteNumericValue(source.target_temp_low);
    const targetHigh = parseFiniteNumericValue(source.target_temp_high);
    if (targetLow !== null && targetHigh !== null && targetLow <= targetHigh) {
      normalized.target_temp_low = targetLow;
      normalized.target_temp_high = targetHigh;
    }
    return normalized;
  }
  function normalizeSetpointScheduleConfig(rawSchedule) {
    const schedule = isObject(rawSchedule) ? rawSchedule : {};
    const slots = Array.isArray(schedule.slots) ? schedule.slots.map((slot, index) => normalizeSetpointScheduleSlot(slot, index)) : [];
    return {
      enabled: schedule.enabled !== false,
      week_starts_on: schedule.week_starts_on === "sunday" ? "sunday" : "monday",
      slots
    };
  }
  var SETPOINT_SCHEDULE_STORAGE_VERSION = 1;
  var SETPOINT_SCHEDULE_STORAGE_VERSION_PACKED = 2;
  var SETPOINT_SCHEDULE_STORAGE_VERSION_BINARY = 3;
  var SETPOINT_SCHEDULE_INPUT_TEXT_MAX = 255;
  var SETPOINT_SCHEDULE_STORAGE_TIME_QUANTUM = SCHEDULE_TIMELINE_SNAP_MINUTES;
  function buildCompactSetpointScheduleSlotId(dayIdx, startMins, endMins) {
    return `c${dayIdx}_${startMins}_${endMins}`;
  }
  function quantizeSetpointScheduleStorageMinutes(minutes) {
    return clamp(
      Math.round((parseFiniteNumericValue(minutes) ?? 0) / SETPOINT_SCHEDULE_STORAGE_TIME_QUANTUM) * SETPOINT_SCHEDULE_STORAGE_TIME_QUANTUM,
      0,
      SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1
    );
  }
  function packSetpointScheduleSlot(dayIdx, startMins, endMins, temperature, enabled = true) {
    const startQ = clamp(Math.floor(quantizeSetpointScheduleStorageMinutes(startMins) / SETPOINT_SCHEDULE_STORAGE_TIME_QUANTUM), 0, 287);
    let endQ = clamp(Math.floor(quantizeSetpointScheduleStorageMinutes(endMins) / SETPOINT_SCHEDULE_STORAGE_TIME_QUANTUM), 0, 287);
    if (endQ <= startQ) {
      endQ = Math.min(startQ + Math.ceil(SCHEDULE_MIN_BLOCK_MINUTES / SETPOINT_SCHEDULE_STORAGE_TIME_QUANTUM), 287);
    }
    const day = clamp(Math.floor(parseFiniteNumericValue(dayIdx) ?? 0), 0, 6);
    const snappedTemp = Math.round((parseFiniteNumericValue(temperature) ?? 21) * 4) / 4;
    const tempInteger = Math.floor(snappedTemp);
    const fractionQ = Math.round((snappedTemp - tempInteger) * 4) & 3;
    const temp = clamp(tempInteger - 5, 0, 255);
    const disabled = enabled === false ? 1 : 0;
    return (startQ | endQ << 9 | day << 18 | disabled << 21 | temp << 22 | fractionQ << 30) >>> 0;
  }
  function unpackSetpointSchedulePacked(packedValue) {
    const numeric = parseFiniteNumericValue(packedValue);
    if (numeric === null || !Number.isInteger(numeric) || numeric < 0 || numeric > 4294967295) return null;
    const packed = numeric >>> 0;
    const startQ = packed & 511;
    const endQ = packed >> 9 & 511;
    const dayIdx = packed >> 18 & 7;
    if (startQ > 287 || endQ > 287 || dayIdx > 6) return null;
    const disabled = packed >> 21 & 1;
    const temperatureInt = (packed >> 22 & 255) + 5;
    const fractionQ = packed >>> 30 & 3;
    const temperature = temperatureInt + fractionQ / 4;
    const startMins = startQ * SETPOINT_SCHEDULE_STORAGE_TIME_QUANTUM;
    let endMins = endQ * SETPOINT_SCHEDULE_STORAGE_TIME_QUANTUM;
    if (endMins <= startMins) {
      endMins = Math.min(startMins + SCHEDULE_MIN_BLOCK_MINUTES, SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1);
    }
    return {
      id: buildCompactSetpointScheduleSlotId(dayIdx, startMins, endMins),
      day: SETPOINT_SCHEDULE_DAY_ORDER[dayIdx] || "mon",
      start: formatScheduleClockMinutes(startMins),
      end: formatScheduleClockMinutes(endMins),
      temperature,
      enabled: disabled !== 1
    };
  }
  function encodeSetpointScheduleBinaryBase64(slots) {
    const bytes = new Uint8Array(slots.length * 4);
    slots.forEach((slot, index) => {
      const dayIdx = Math.max(0, SETPOINT_SCHEDULE_DAY_ORDER.findIndex((day) => day === slot.day));
      const startMins = parseScheduleClockMinutes(slot.start) ?? 0;
      const endMins = parseScheduleClockMinutes(slot.end) ?? startMins + 60;
      const packed = packSetpointScheduleSlot(dayIdx, startMins, endMins, slot.temperature, slot.enabled);
      const offset = index * 4;
      bytes[offset] = packed >>> 24 & 255;
      bytes[offset + 1] = packed >>> 16 & 255;
      bytes[offset + 2] = packed >>> 8 & 255;
      bytes[offset + 3] = packed & 255;
    });
    if (typeof btoa === "function") {
      let binary = "";
      bytes.forEach((byte) => {
        binary += String.fromCharCode(byte);
      });
      return btoa(binary);
    }
    return "";
  }
  function decodeSetpointScheduleBinaryBase64(base64Value, slotCountHint = null) {
    const raw = String(base64Value ?? "").trim();
    if (!raw) {
      return [];
    }
    let bytes;
    if (typeof atob === "function") {
      try {
        const binary = atob(raw);
        bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      } catch (_error) {
        return [];
      }
    } else {
      return [];
    }
    const hint = parseFiniteNumericValue(slotCountHint);
    const slotCount = Math.min(Math.floor(bytes.length / 4), hint !== null && hint > 0 ? Math.floor(hint) : Math.floor(bytes.length / 4));
    const slots = [];
    for (let index = 0; index < slotCount; index += 1) {
      const offset = index * 4;
      if (offset + 3 >= bytes.length) {
        break;
      }
      const packed = ((bytes[offset] ?? 0) << 24 | (bytes[offset + 1] ?? 0) << 16 | (bytes[offset + 2] ?? 0) << 8 | (bytes[offset + 3] ?? 0)) >>> 0;
      const slot = unpackSetpointSchedulePacked(packed);
      if (slot) slots.push(slot);
    }
    return slots;
  }
  function decodeSetpointScheduleStorageState(rawState) {
    const trimmed = String(rawState ?? "").trim();
    if (!trimmed || trimmed === "unknown" || trimmed === "unavailable") {
      return normalizeSetpointScheduleConfig({ enabled: true, slots: [] });
    }
    try {
      const parsed = JSON.parse(trimmed);
      if (!isObject(parsed)) {
        return normalizeSetpointScheduleConfig({ enabled: true, slots: [] });
      }
      if (Number(parsed.v) === SETPOINT_SCHEDULE_STORAGE_VERSION_BINARY && typeof parsed.b === "string") {
        const enabled = parsed.e !== 0;
        const slots = decodeSetpointScheduleBinaryBase64(parsed.b, parsed.n);
        return normalizeSetpointScheduleConfig({ enabled, slots });
      }
      if (Number(parsed.v) === SETPOINT_SCHEDULE_STORAGE_VERSION_PACKED && Array.isArray(parsed.s)) {
        const enabled = parsed.e !== 0;
        const slots = parsed.s.map((value) => unpackSetpointSchedulePacked(value)).filter((slot) => slot !== null);
        return normalizeSetpointScheduleConfig({ enabled, slots });
      }
      if (Number(parsed.v) === SETPOINT_SCHEDULE_STORAGE_VERSION && Array.isArray(parsed.s)) {
        const enabled = parsed.e !== 0;
        const slots = parsed.s.map((row, index) => {
          if (!Array.isArray(row) || row.length < 4) {
            return null;
          }
          const day = parseFiniteNumericValue(row[0]);
          const start = parseFiniteNumericValue(row[1]);
          const end = parseFiniteNumericValue(row[2]);
          if (day === null || start === null || end === null) return null;
          const dayIdx = clamp(Math.floor(day), 0, SETPOINT_SCHEDULE_DAY_ORDER.length - 1);
          const startMins = clamp(start, 0, SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1);
          let endMins = clamp(end, 0, SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1);
          const temperature = parseFiniteNumericValue(row[3]);
          const slotEnabled = row[4] === void 0 || Number(row[4]) !== 0;
          if (endMins <= startMins) {
            endMins = Math.min(startMins + 60, SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1);
          }
          return {
            id: buildCompactSetpointScheduleSlotId(dayIdx, startMins, endMins),
            day: SETPOINT_SCHEDULE_DAY_ORDER[dayIdx] || SETPOINT_SCHEDULE_DAY_ORDER[index % 7],
            start: formatScheduleClockMinutes(startMins),
            end: formatScheduleClockMinutes(endMins),
            temperature: temperature !== null ? temperature : 21,
            enabled: slotEnabled
          };
        }).filter(Boolean);
        return normalizeSetpointScheduleConfig({ enabled, slots });
      }
      return normalizeSetpointScheduleConfig(parsed);
    } catch (_error) {
      return normalizeSetpointScheduleConfig({ enabled: true, slots: [] });
    }
  }
  function encodeSetpointScheduleStorageState(schedule) {
    const normalized = normalizeSetpointScheduleConfig(schedule);
    const pathBCandidates = [];
    const overflowCandidates = [];
    if (normalized.slots.length > 0) {
      const packed = normalized.slots.map((slot) => {
        const dayIdx = Math.max(0, SETPOINT_SCHEDULE_DAY_ORDER.findIndex((day) => day === slot.day));
        const startMins = parseScheduleClockMinutes(slot.start) ?? 0;
        const endMins = parseScheduleClockMinutes(slot.end) ?? startMins + 60;
        return packSetpointScheduleSlot(dayIdx, startMins, endMins, slot.temperature, slot.enabled);
      });
      const binaryPayload = {
        v: SETPOINT_SCHEDULE_STORAGE_VERSION_BINARY,
        b: encodeSetpointScheduleBinaryBase64(normalized.slots),
        n: normalized.slots.length
      };
      if (normalized.enabled === false) {
        binaryPayload.e = 0;
      }
      overflowCandidates.push(JSON.stringify(binaryPayload));
      const packedPayload = {
        v: SETPOINT_SCHEDULE_STORAGE_VERSION_PACKED,
        s: packed
      };
      if (normalized.enabled === false) {
        packedPayload.e = 0;
      }
      pathBCandidates.push(JSON.stringify(packedPayload));
    }
    const rows = normalized.slots.map((slot) => {
      const dayIdx = Math.max(0, SETPOINT_SCHEDULE_DAY_ORDER.findIndex((day) => day === slot.day));
      const startMins = parseScheduleClockMinutes(slot.start) ?? 0;
      const endMins = parseScheduleClockMinutes(slot.end) ?? startMins + 60;
      const row = [dayIdx, startMins, endMins, slot.temperature];
      if (slot.enabled === false) {
        row.push(0);
      }
      return row;
    });
    const legacyCompactPayload = {
      v: SETPOINT_SCHEDULE_STORAGE_VERSION,
      s: rows
    };
    if (normalized.enabled === false) {
      legacyCompactPayload.e = 0;
    }
    pathBCandidates.push(JSON.stringify(legacyCompactPayload));
    if (!normalized.slots.length) {
      const emptyPayload = { v: SETPOINT_SCHEDULE_STORAGE_VERSION, s: [] };
      if (normalized.enabled === false) {
        emptyPayload.e = 0;
      }
      pathBCandidates.push(JSON.stringify(emptyPayload));
    }
    const pathBWithinLimit = pathBCandidates.filter((candidate) => candidate.length <= SETPOINT_SCHEDULE_INPUT_TEXT_MAX);
    if (pathBWithinLimit.length) {
      return pathBWithinLimit.sort((left, right) => left.length - right.length)[0] ?? "";
    }
    const withinLimit = [...overflowCandidates, ...pathBCandidates].filter((candidate) => candidate.length <= SETPOINT_SCHEDULE_INPUT_TEXT_MAX);
    if (withinLimit.length) {
      return withinLimit.sort((left, right) => left.length - right.length)[0] ?? "";
    }
    return [...overflowCandidates, ...pathBCandidates].sort((left, right) => left.length - right.length)[0] ?? "";
  }
  function isSetpointScheduleStorageStateWithinLimit(storageState) {
    return String(storageState ?? "").length <= SETPOINT_SCHEDULE_INPUT_TEXT_MAX;
  }
  function normalizeSetpointScheduleWeekStartsOn(value) {
    const key = String(value ?? "monday").trim().toLowerCase();
    return key === "sunday" ? "sunday" : "monday";
  }
  function getSetpointScheduleDayOrder(weekStartsOn) {
    if (normalizeSetpointScheduleWeekStartsOn(weekStartsOn) === "sunday") {
      return ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
    }
    return [...SETPOINT_SCHEDULE_DAY_ORDER];
  }
  function snapScheduleTimelineMinutes(minutes) {
    return clamp(
      Math.round((parseFiniteNumericValue(minutes) ?? 0) / SCHEDULE_TIMELINE_SNAP_MINUTES) * SCHEDULE_TIMELINE_SNAP_MINUTES,
      0,
      SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1
    );
  }
  function getSetpointScheduleBlockLayout(value) {
    const slot = isObject(value) ? value : {};
    const start = parseScheduleClockMinutes(slot.start) ?? 0;
    let end = parseScheduleClockMinutes(slot.end) ?? start + 60;
    if (end <= start) {
      end = Math.min(start + SCHEDULE_MIN_BLOCK_MINUTES, SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1);
    }
    const span = Math.max(end - start, SCHEDULE_MIN_BLOCK_MINUTES);
    const left = start / SETPOINT_SCHEDULE_MINUTES_PER_DAY * 100;
    const width = span / SETPOINT_SCHEDULE_MINUTES_PER_DAY * 100;
    return { start, end, left, width };
  }
  function findScheduleGapForDay(slots, day) {
    const daySlots = (Array.isArray(slots) ? slots : []).filter((slot) => isObject(slot) && slot.day === day && slot.enabled !== false).map((slot) => {
      const start2 = parseScheduleClockMinutes(slot.start) ?? 0;
      const end = parseScheduleClockMinutes(slot.end) ?? start2 + 60;
      return { start: start2, end: Math.max(end, start2 + SCHEDULE_MIN_BLOCK_MINUTES) };
    }).sort((left, right) => left.start - right.start);
    if (!daySlots.length) {
      return {
        start: 0,
        end: SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1
      };
    }
    let best = { start: 0, end: 0, size: 0 };
    let cursor = 0;
    daySlots.forEach((slot) => {
      const gapSize = slot.start - cursor;
      if (gapSize > best.size) {
        best = { start: cursor, end: slot.start, size: gapSize };
      }
      cursor = Math.max(cursor, slot.end);
    });
    const tailSize = SETPOINT_SCHEDULE_MINUTES_PER_DAY - cursor;
    if (tailSize > best.size) {
      best = { start: cursor, end: SETPOINT_SCHEDULE_MINUTES_PER_DAY, size: tailSize };
    }
    if (best.size >= SCHEDULE_MIN_BLOCK_MINUTES) {
      return {
        start: best.start,
        end: Math.max(best.start + SCHEDULE_MIN_BLOCK_MINUTES, best.end - 1)
      };
    }
    const last = daySlots[daySlots.length - 1];
    const start = clamp(last?.end ?? 0, 0, SETPOINT_SCHEDULE_MINUTES_PER_DAY - SCHEDULE_MIN_BLOCK_MINUTES);
    return {
      start,
      end: Math.min(start + 60, SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1)
    };
  }
  function scheduleMinutesFromTrackClientX(track, clientX) {
    const rect = track.getBoundingClientRect();
    if (!Number.isFinite(rect.width) || rect.width <= 0 || !Number.isFinite(rect.left) || !Number.isFinite(clientX)) {
      return 0;
    }
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    return snapScheduleTimelineMinutes(ratio * SETPOINT_SCHEDULE_MINUTES_PER_DAY);
  }
  var SETPOINT_SCHEDULE_HA_WEEKDAY = {
    mon: ["mon"],
    tue: ["tue"],
    wed: ["wed"],
    thu: ["thu"],
    fri: ["fri"],
    sat: ["sat"],
    sun: ["sun"]
  };
  function trimEdgeUnderscores(value) {
    let start = 0;
    let end = value.length;
    while (start < end && value.charCodeAt(start) === 95) start += 1;
    while (end > start && value.charCodeAt(end - 1) === 95) end -= 1;
    return value.slice(start, end);
  }
  function getClimateScheduleStorageEntityId(entityId, configuredHelper = "") {
    const custom = String(configuredHelper ?? "").trim();
    if (custom) {
      return custom;
    }
    const slug = trimEdgeUnderscores(String(entityId ?? "").trim().replace(/^climate\./, "").replace(/[^a-z0-9_]+/gi, "_"));
    return slug ? `input_text.nodalia_climate_schedule_${slug}` : "";
  }
  function buildClimateSetpointScheduleAutomationId(entityId, slotId) {
    const base = `nodalia_climate_${String(entityId ?? "").replace(".", "_")}_${String(slotId ?? "")}`;
    return base.replace(/[^a-z0-9_]/gi, "_").slice(0, 120);
  }
  function buildClimateSetpointScheduleAutomationSpecs(entityId, value, friendlyName = "") {
    const schedule = isObject(value) ? value : {};
    if (!String(entityId ?? "").trim() || schedule?.enabled === false) {
      return [];
    }
    const label = String(friendlyName || entityId).trim();
    return (Array.isArray(schedule?.slots) ? schedule.slots : []).filter((slot) => isObject(slot) && slot.enabled !== false).map((slot) => {
      const start = String(slot.start || "08:00").trim();
      const at = /^\d{2}:\d{2}:\d{2}$/.test(start) ? start : `${start}:00`;
      const weekday = typeof slot.day === "string" && Object.prototype.hasOwnProperty.call(SETPOINT_SCHEDULE_HA_WEEKDAY, slot.day) ? SETPOINT_SCHEDULE_HA_WEEKDAY[normalizeSetpointScheduleDay(slot.day)] : [String(slot.day ?? "mon")];
      return {
        id: buildClimateSetpointScheduleAutomationId(entityId, slot.id),
        alias: `Nodalia | ${label} | ${slot.day} ${slot.start}-${slot.end}`,
        description: "Managed by Nodalia Climate Card setpoint schedule webhook.",
        mode: "single",
        trigger: [{ platform: "time", at }],
        condition: [{ condition: "time", weekday }],
        action: [{
          action: "climate.set_temperature",
          target: { entity_id: entityId },
          data: { temperature: slot.temperature }
        }]
      };
    });
  }
  function yamlQuote(value) {
    return `'${String(value ?? "").replace(/'/g, "''")}'`;
  }
  function buildClimateSetpointScheduleAutomationsYaml(entityId, schedule, friendlyName = "") {
    const specs = buildClimateSetpointScheduleAutomationSpecs(entityId, schedule, friendlyName);
    if (!specs.length) {
      return "";
    }
    return specs.map((spec) => {
      const triggerAt = spec.trigger?.[0]?.at || "08:00:00";
      const weekday = spec.condition?.[0]?.weekday || ["mon"];
      const temperature = spec.action?.[0]?.data?.temperature ?? 21;
      const weekdayYaml = weekday.map((day) => `        - ${day}`).join("\n");
      return `- id: ${yamlQuote(spec.id)}
  alias: ${yamlQuote(spec.alias)}
  description: ${yamlQuote(spec.description)}
  mode: single
  trigger:
    - platform: time
      at: ${yamlQuote(triggerAt)}
  condition:
    - condition: time
      weekday:
${weekdayYaml}
  action:
    - action: climate.set_temperature
      target:
        entity_id: ${yamlQuote(entityId)}
      data:
        temperature: ${temperature}`;
    }).join("\n\n");
  }
  function buildClimateSetpointScheduleWebhookBody(value = {}) {
    const options = isObject(value) ? value : {};
    const entityId = String(options.entityId ?? "").trim();
    const schedule = normalizeSetpointScheduleConfig(options.schedule);
    const storageEntityId = String(options.storageEntityId ?? "").trim();
    const friendlyName = String(options.friendlyName ?? "").trim();
    const automationSpecs = buildClimateSetpointScheduleAutomationSpecs(entityId, schedule, friendlyName);
    const storageState = encodeSetpointScheduleStorageState(schedule);
    const automationYamlBundle = buildClimateSetpointScheduleAutomationsYaml(entityId, schedule, friendlyName);
    return {
      type: "climate_setpoint_schedule",
      card: CARD_TAG,
      card_version: options.cardVersion || CARD_VERSION,
      entity_id: entityId,
      friendly_name: friendlyName,
      schedule,
      storage_entity_id: storageEntityId,
      storage_state: storageState,
      automation_specs: automationSpecs,
      automation_yaml_bundle: automationYamlBundle,
      automation_id_prefix: entityId ? `nodalia_climate_${entityId.replace(".", "_")}_` : "nodalia_climate_",
      ha_action: storageEntityId ? {
        action: "input_text.set_value",
        target: { entity_id: storageEntityId },
        data: { value: storageState }
      } : null
    };
  }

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

  // src/cards/climate/climate-config.ts
  var DEFAULT_CONFIG = {
    entity: "",
    language: "auto",
    name: "",
    layout: "circular",
    icon: "",
    entity_picture: "",
    show_entity_picture: false,
    show_state_chip: true,
    show_current_temperature_chip: true,
    show_humidity_chip: true,
    show_mode_buttons: true,
    show_step_controls: true,
    show_schedule_button: true,
    show_unavailable_badge: true,
    setpoint_schedule_webhook: "",
    setpoint_schedule_helper: "",
    /** `"monday"` (default) or `"sunday"` — first row in the schedule agenda. */
    setpoint_schedule_week_starts_on: "monday",
    security: {
      allow_webhooks_for_non_admin: false,
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: ["climate"]
    },
    tap_action: "more-info",
    hold_action: "more-info",
    double_tap_action: "none",
    display: {
      /** `"target"` (default): large dial = setpoint; secondary = current when a target exists. `"current"`: swap. */
      main_temperature: "target"
    },
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false,
      scrolls: {
        temperature_dial: true
      }
    },
    animations: {
      enabled: true,
      dial_duration: 220,
      button_bounce_duration: 340,
      content_duration: 420
    },
    styles: {
      card: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "30px",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "16px",
        gap: "16px"
      },
      icon: {
        size: "58px",
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        color: "var(--primary-text-color)",
        on_color: "var(--primary-text-color)",
        off_color: "var(--primary-text-color)"
      },
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 10px",
      chip_border_radius: "999px",
      title_size: "16px",
      current_size: "16px",
      target_size: "50px",
      dial: {
        size: "280px",
        max_size: "480px",
        stroke: "18px",
        thumb_size: "24px",
        /** Inactive arc: must read on warm accent-tinted dial surfaces (not only flat `ha-card-background`). */
        track_color: "color-mix(in srgb, var(--primary-text-color) 32%, var(--divider-color))",
        background: "color-mix(in srgb, var(--primary-text-color) 5%, transparent)",
        heat_color: "#f59f42",
        cool_color: "#71c0ff",
        dry_color: "#7fd0c8",
        auto_color: "#c5a66f",
        fan_color: "#83d39c",
        off_color: "var(--primary-text-color)"
      },
      control: {
        size: "42px",
        accent_background: "rgba(113, 192, 255, 0.18)",
        accent_color: "var(--primary-text-color)"
      },
      step_control: {
        size: "50px"
      }
    }
  };
  var STUB_CONFIG = {
    entity: "climate.salon",
    name: "Salon"
  };
  function migrateLegacyClimateOffColors(styles) {
    if (!isObject(styles) || !isObject(styles.icon)) return;
    const iconOff = String(styles.icon.off_color ?? "").trim();
    if (iconOff && (LEGACY_CLIMATE_ICON_OFF_COLORS.includes(iconOff) || /^var\(\s*--state-inactive-color/i.test(iconOff))) {
      styles.icon.off_color = DEFAULT_CONFIG.styles.icon.off_color;
    }
    if (isObject(styles.dial)) {
      const dialOff = String(styles.dial.off_color ?? "").trim();
      if (dialOff === LEGACY_CLIMATE_DIAL_OFF_COLOR) styles.dial.off_color = DEFAULT_CONFIG.styles.dial.off_color;
      const track = String(styles.dial.track_color ?? "").trim().replace(/\s+/g, " ");
      if (track === LEGACY_CLIMATE_DIAL_TRACK_COLOR.replace(/\s+/g, " ")) styles.dial.track_color = DEFAULT_CONFIG.styles.dial.track_color;
      const dialBg = String(styles.dial.background ?? "").trim().replace(/\s+/g, " ");
      if (dialBg === LEGACY_CLIMATE_DIAL_BACKGROUND.replace(/\s+/g, " ")) styles.dial.background = DEFAULT_CONFIG.styles.dial.background;
    }
  }
  function normalizeConfig(rawConfig = {}) {
    const raw = isObject(rawConfig) ? rawConfig : {};
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, raw);
    const norm = (value, fallback) => {
      const key = String(value ?? fallback).trim().toLowerCase();
      return key === "more-info" || key === "none" ? key : fallback;
    };
    migrateLegacyClimateOffColors(config.styles);
    const rawSecurity = isObject(config.security) ? config.security : {};
    const security = window.NodaliaUtils.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...rawSecurity };
    const list = (value, fallback) => Array.isArray(value) ? value.map((item) => String(item || "").trim().toLowerCase()).filter(Boolean) : [...fallback];
    const display = isObject(config.display) ? config.display : {};
    const haptics = isObject(config.haptics) ? config.haptics : {};
    const scrolls = isObject(haptics.scrolls) ? haptics.scrolls : {};
    const animations = isObject(config.animations) ? config.animations : {};
    return {
      ...config,
      entity: String(config.entity ?? ""),
      name: String(config.name ?? ""),
      icon: String(config.icon ?? ""),
      tap_action: norm(config.tap_action, "more-info"),
      hold_action: norm(config.hold_action, "more-info"),
      double_tap_action: norm(config.double_tap_action, "none"),
      language: typeof config.language === "string" ? config.language : "auto",
      layout: normalizeTextKey(config.layout) === "compact" ? "compact" : "circular",
      entity_picture: String(config.entity_picture ?? "").trim(),
      show_entity_picture: config.show_entity_picture === true,
      show_state_chip: config.show_state_chip !== false,
      show_current_temperature_chip: config.show_current_temperature_chip !== false,
      show_humidity_chip: config.show_humidity_chip !== false,
      show_mode_buttons: config.show_mode_buttons !== false,
      show_step_controls: config.show_step_controls !== false,
      show_schedule_button: config.show_schedule_button !== false,
      show_unavailable_badge: config.show_unavailable_badge !== false,
      setpoint_schedule_webhook: String(config.setpoint_schedule_webhook ?? "").trim(),
      setpoint_schedule_helper: String(config.setpoint_schedule_helper ?? "").trim(),
      setpoint_schedule_week_starts_on: normalizeSetpointScheduleWeekStartsOn(config.setpoint_schedule_week_starts_on),
      security: {
        ...security,
        allow_webhooks_for_non_admin: rawSecurity.allow_webhooks_for_non_admin === true,
        strict_service_actions: security.strict_service_actions === true,
        allowed_services: list(security.allowed_services, DEFAULT_CONFIG.security.allowed_services),
        allowed_service_domains: list(security.allowed_service_domains, DEFAULT_CONFIG.security.allowed_service_domains)
      },
      display: { ...display, main_temperature: normalizeTextKey(display.main_temperature) === "current" ? "current" : "target" },
      haptics: {
        ...haptics,
        enabled: haptics.enabled === true,
        style: String(haptics.style ?? DEFAULT_CONFIG.haptics.style),
        fallback_vibrate: haptics.fallback_vibrate === true,
        scrolls: { ...scrolls, temperature_dial: scrolls.temperature_dial !== false }
      },
      animations: {
        ...animations,
        enabled: animations.enabled !== false,
        dial_duration: parseFiniteNumericValue(animations.dial_duration) ?? DEFAULT_CONFIG.animations.dial_duration,
        button_bounce_duration: parseFiniteNumericValue(animations.button_bounce_duration) ?? DEFAULT_CONFIG.animations.button_bounce_duration,
        content_duration: parseFiniteNumericValue(animations.content_duration) ?? DEFAULT_CONFIG.animations.content_duration
      },
      styles: normalizeControlStyles(config.styles, DEFAULT_CONFIG.styles)
    };
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

  // src/cards/climate/climate-static-2.css
  var climate_static_2_default = ".climate-card--layout-compact .climate-card__copy{gap:10px}.climate-card--layout-compact .climate-card__headline{gap:10px}.climate-card--layout-compact .climate-card__title{font-size:12px;line-height:1.15}.climate-card--layout-compact .climate-card__chips{gap:10px}.climate-card--layout-compact .climate-card__chip{font-size:11px;height:24px;padding:0 9px}.climate-card__compact-degree{font-size:.42em;font-weight:600;margin-left:2px;vertical-align:top}.climate-card__chip--target .climate-card__compact-degree{font-size:1em;margin-left:1px;vertical-align:baseline}.climate-card__compact-controls-shell{display:grid;grid-template-rows:1fr;margin-top:16px;min-width:0;overflow:visible}.climate-card__compact-controls-inner{display:grid;gap:10px;min-width:0}.climate-card__compact-slider-row{align-items:center;display:grid;gap:14px;grid-template-columns:minmax(0,1fr) auto;min-width:0;overflow:visible;padding-inline:4px}.climate-card__compact-sliders{display:grid;gap:8px;min-width:0}.climate-card__compact-slider{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr);min-width:0}.climate-card__compact-slider-label,.climate-card__compact-slider>strong{color:var(--secondary-text-color);font-size:11px;font-weight:700;white-space:nowrap}.climate-card__compact-sliders--single :is(.climate-card__compact-slider-label,.climate-card__compact-slider>strong){display:none}.climate-card__compact-sliders--range .climate-card__compact-slider{grid-template-columns:auto minmax(80px,1fr) auto}.climate-card__compact-slider>strong{color:var(--primary-text-color);min-width:42px;text-align:right}.climate-card__compact-slider-shell{align-items:center;background:transparent;border:0;border-radius:999px;box-shadow:none;display:flex;height:44px;min-width:0;overflow:visible;padding:0;position:relative}.climate-card__compact-slider-track{background:color-mix(in srgb,var(--primary-text-color) 9%,transparent);border-radius:999px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.14);height:28px;inset:50% 0 auto;overflow:hidden;pointer-events:none;position:absolute;transform:translateY(-50%)}.climate-card__compact-slider-thumb{background:linear-gradient(180deg,#ffffff 0%,#f3f5f8 100%);border:0;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.28),0 0 0 1px rgba(0,0,0,0.08);display:block;height:22px;left:calc(14px + ((100% - 28px) * var(--compact-progress, 0)));pointer-events:none;position:absolute;top:50%;transform:translate(-50%,-50%) scale(1);transition:left 220ms cubic-bezier(0.22,1,0.36,1),transform 180ms cubic-bezier(0.22,1,0.36,1),box-shadow 180ms ease;width:22px;z-index:2}.climate-card__compact-slider-shell:active .climate-card__compact-slider-track::before{transition:none}.climate-card__compact-slider-shell:active .climate-card__compact-slider-thumb{transition:transform 140ms cubic-bezier(0.22,1,0.36,1),box-shadow 140ms ease}.climate-card__compact-slider-shell:hover .climate-card__compact-slider-thumb,.climate-card__compact-slider-shell:active .climate-card__compact-slider-thumb{box-shadow:0 4px 12px rgba(0,0,0,0.32),0 0 0 2px rgba(255,255,255,0.22);transform:translate(-50%,-50%) scale(1.1)}";

  // src/cards/climate/climate-static-1.css
  var climate_static_1_default = '.climate-schedule-expanded{--climate-schedule-accent: var(--primary-color);inset:0;opacity:0;pointer-events:none;position:fixed;transition:opacity 240ms cubic-bezier(0.22,1,0.36,1);z-index:120}.climate-schedule-expanded.is-open{opacity:1;pointer-events:auto}.climate-schedule-expanded__backdrop{-webkit-backdrop-filter:blur(20px) saturate(1.15);backdrop-filter:blur(20px) saturate(1.15);background:rgba(8,10,16,0.54);inset:0;position:absolute}.climate-schedule-expanded__panel{background:radial-gradient(circle at 12% 6%,color-mix(in srgb,var(--climate-schedule-accent) 18%,transparent) 0%,transparent 46%),var(--ha-card-background, var(--card-background-color, #1d212b));border:0;border-radius:30px;box-shadow:0 32px 80px rgba(0,0,0,0.42),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color);display:grid;gap:14px;grid-template-rows:auto auto minmax(0,1fr) auto;isolation:isolate;left:50%;max-height:min(90vh,920px);max-height:min(90dvh,920px);max-width:min(calc(100vw - 24px),920px);overflow:hidden;padding:22px;position:absolute;top:50%;transform:translate(-50%,calc(-50% + 14px)) scale(0.968);transition:transform 320ms cubic-bezier(0.22,1,0.36,1);width:min(calc(100vw - 24px),920px);z-index:1}.climate-schedule-expanded.is-open .climate-schedule-expanded__panel{transform:translate(-50%,-50%) scale(1)}.climate-schedule-expanded__toolbar{align-items:center;display:flex;gap:12px;justify-content:space-between}.climate-schedule-expanded__toolbar-lead{align-items:center;display:flex;flex:1 1 auto;gap:12px;min-width:0}.climate-schedule-expanded__toolbar-icon{align-items:center;background:color-mix(in srgb,var(--climate-schedule-accent) 20%,color-mix(in srgb,var(--primary-text-color) 6%,transparent));border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 10%,transparent);color:var(--climate-schedule-accent);display:inline-flex;flex:0 0 auto;height:42px;justify-content:center;width:42px}.climate-schedule-expanded__toolbar-icon ha-icon{--mdc-icon-size: 21px}.climate-schedule-expanded__toolbar-copy{display:grid;flex:1 1 auto;gap:3px;min-width:0}.climate-schedule-expanded__title{font-size:18px;font-weight:800;letter-spacing:-0.025em;line-height:1.15}.climate-schedule-expanded__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.4}.climate-schedule-expanded__close{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);color:var(--primary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:36px;justify-content:center;margin:0;padding:0;transition:background 150ms ease;width:36px}.climate-schedule-expanded__close:hover{background:color-mix(in srgb,var(--primary-text-color) 14%,transparent)}.climate-schedule-expanded__close ha-icon{--mdc-icon-size: 18px}.climate-schedule-expanded__error{align-items:flex-start;background:color-mix(in srgb,var(--error-color, #db4437) 12%,transparent);border:1px solid color-mix(in srgb,var(--error-color, #db4437) 35%,transparent);border-radius:10px;color:var(--error-color, #db4437);display:flex;font-size:12px;gap:8px;line-height:1.4;padding:8px 10px}.climate-schedule-expanded__error ha-icon{--mdc-icon-size: 16px;flex:0 0 auto;margin-top:1px}.climate-schedule-expanded__enabled{align-items:center;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);cursor:pointer;display:flex;gap:12px;justify-content:space-between;min-height:46px;padding:10px 16px;width:100%}.climate-schedule-expanded__enabled-label{font-size:13.5px;font-weight:700;letter-spacing:-0.01em}.climate-schedule-expanded__enabled input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.climate-schedule-expanded__enabled-switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;border-radius:999px;display:inline-flex;flex:0 0 auto;height:24px;position:relative;transition:background 160ms ease;width:44px}.climate-schedule-expanded__enabled-switch::before{background:#ffffff;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.26);content:"";height:18px;left:3px;position:absolute;top:3px;transition:transform 160ms cubic-bezier(0.22,1,0.36,1);width:18px}.climate-schedule-expanded__enabled input:checked+.climate-schedule-expanded__enabled-switch{background:var(--climate-schedule-accent)}.climate-schedule-expanded__enabled input:checked+.climate-schedule-expanded__enabled-switch::before{transform:translateX(20px)}.climate-schedule-agenda{display:grid;gap:10px;max-height:min(54vh,520px);overflow:auto;overscroll-behavior:contain;padding:2px 2px 6px 0;touch-action:pan-y;-webkit-overflow-scrolling:touch}.climate-schedule-agenda__row{background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);border-radius:20px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:8px;padding:12px 14px}.climate-schedule-agenda__row-head{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(84px,110px) minmax(0,1fr)}.climate-schedule-agenda__day-label{font-size:13.5px;font-weight:800;letter-spacing:-0.01em;text-transform:capitalize}.climate-schedule-agenda__day-add{align-items:center;appearance:none;background:color-mix(in srgb,var(--climate-schedule-accent) 16%,color-mix(in srgb,var(--primary-text-color) 5%,transparent));border:0;border-radius:999px;color:var(--climate-schedule-accent);cursor:pointer;display:inline-flex;height:30px;justify-content:center;justify-self:end;margin:0;padding:0;transition:background 150ms ease,transform 150ms ease;width:30px}.climate-schedule-agenda__day-add:hover{background:color-mix(in srgb,var(--climate-schedule-accent) 26%,color-mix(in srgb,var(--primary-text-color) 6%,transparent))}.climate-schedule-agenda__day-add ha-icon{--mdc-icon-size: 18px}.climate-schedule-agenda__timeline-wrap{display:grid;gap:4px;grid-column:1 / -1}.climate-schedule-agenda__track{background:color-mix(in srgb,var(--primary-text-color) 6%,transparent);border:0;border-radius:16px;height:56px;overflow:hidden;position:relative;touch-action:none;user-select:none}.climate-schedule-agenda__track-grid{display:grid;grid-template-columns:repeat(4,1fr);height:100%;inset:0;pointer-events:none;position:absolute;z-index:0}.climate-schedule-agenda__track-grid span{border-right:1px dashed color-mix(in srgb,var(--primary-text-color) 10%,transparent)}.climate-schedule-agenda__track-grid span:last-child{border-right:0}.climate-schedule-agenda__blocks{height:100%;inset:0;position:absolute;z-index:1}.climate-schedule-agenda__track-empty{color:var(--secondary-text-color);font-size:11px;font-weight:600;left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);white-space:nowrap}.climate-schedule-agenda__axis{color:var(--secondary-text-color);display:grid;font-size:10px;font-weight:700;grid-template-columns:repeat(5,1fr);letter-spacing:0.02em;text-align:center}.climate-schedule-agenda__block{align-items:stretch;background:linear-gradient(135deg,color-mix(in srgb,var(--schedule-accent, var(--climate-schedule-accent)) 92%,#ffffff) 0%,color-mix(in srgb,var(--schedule-accent, var(--climate-schedule-accent)) 88%,#b85d14) 100%);border:0;border-radius:12px;box-shadow:0 4px 12px color-mix(in srgb,var(--schedule-accent, var(--climate-schedule-accent)) 28%,transparent),inset 0 1px 0 rgba(255,255,255,0.28);color:#ffffff;cursor:pointer;display:grid;grid-template-columns:8px minmax(0,1fr) 8px;height:calc(100% - 8px);left:var(--block-left, 0%);min-width:46px;overflow:hidden;position:absolute;text-shadow:0 1px 2px rgba(0,0,0,0.22);top:4px;touch-action:none;width:var(--block-width, 20%);z-index:1}.climate-schedule-agenda__block.is-selected{box-shadow:0 0 0 2px color-mix(in srgb,var(--primary-text-color) 42%,var(--schedule-accent, var(--climate-schedule-accent))),0 6px 16px color-mix(in srgb,var(--schedule-accent, var(--climate-schedule-accent)) 36%,transparent),inset 0 1px 0 rgba(255,255,255,0.34);z-index:2}.climate-schedule-agenda__block:active{cursor:grabbing}.climate-schedule-agenda__block-grip{cursor:ew-resize;display:block;flex:0 0 10px;min-height:100%;touch-action:none;z-index:2}.climate-schedule-agenda__block-body{align-items:center;display:flex;flex-direction:column;gap:1px;justify-content:center;min-width:0;overflow:hidden;padding:0 2px;pointer-events:none}.climate-schedule-agenda__block-time{font-size:10px;font-variant-numeric:tabular-nums;font-weight:700;line-height:1.15;max-width:100%;opacity:0.92;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.climate-schedule-agenda__block-temp{font-size:11.5px;font-variant-numeric:tabular-nums;font-weight:800;line-height:1.15}.climate-schedule-agenda__editor{display:none;gap:8px;grid-column:1 / -1;grid-template-columns:repeat(2,minmax(0,1fr)) auto}.climate-schedule-agenda__editor.is-visible{display:grid}.climate-schedule-agenda__editor-field{display:grid;gap:4px;min-width:0}.climate-schedule-agenda__editor-field--temp{grid-column:1 / -1}.climate-schedule-agenda__editor-field>span{color:var(--secondary-text-color);font-size:10px;font-weight:700}.climate-schedule-agenda__editor-field input{appearance:none;background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);border:0;border-radius:12px;color:var(--primary-text-color);font:inherit;font-size:12.5px;font-variant-numeric:tabular-nums;font-weight:700;min-height:38px;padding:6px 10px;width:100%}.climate-schedule-agenda__editor-remove{align-items:center;appearance:none;align-self:end;background:color-mix(in srgb,var(--error-color, #db4437) 14%,transparent);border:0;border-radius:999px;color:var(--error-color, #db4437);cursor:pointer;display:inline-flex;height:38px;justify-content:center;margin:0;padding:0;width:38px}.climate-schedule-agenda__editor-remove ha-icon{--mdc-icon-size: 18px}.climate-schedule-expanded__actions{border-top:1px solid color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;padding-top:12px}.climate-schedule-expanded__btn{appearance:none;background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:0;border-radius:999px;color:var(--primary-text-color);cursor:pointer;font:inherit;font-size:13px;font-weight:700;min-height:40px;padding:0 18px;transition:background 150ms ease,transform 150ms ease,box-shadow 150ms ease}.climate-schedule-expanded__btn:hover:not(:disabled){background:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.climate-schedule-expanded__btn:disabled{cursor:default;opacity:0.5}.climate-schedule-expanded__btn--primary{background:var(--climate-schedule-accent);box-shadow:0 8px 20px color-mix(in srgb,var(--climate-schedule-accent) 34%,transparent);color:#ffffff;text-shadow:0 1px 2px rgba(0,0,0,0.16)}.climate-schedule-expanded__btn--primary:hover:not(:disabled){background:color-mix(in srgb,var(--climate-schedule-accent) 88%,#ffffff)}@media(max-width:640px){.climate-schedule-expanded__panel{border-radius:14px;max-height:94vh;max-height:94dvh;max-width:min(calc(100vw - 16px),920px);left:50%;top:50%;transform:translate(-50%,-50%);width:min(calc(100vw - 16px),920px)}.climate-schedule-agenda__row-head{grid-template-columns:minmax(64px,80px) minmax(0,1fr)}}';

  // src/cards/climate/climate-static-0.css
  var climate_static_0_default = "@keyframes climate-card-button-bounce{0%{transform:scale(1)}36%{transform:scale(0.935)}72%{transform:scale(1.022)}100%{transform:scale(1)}}@keyframes climate-card-fade-up{0%{opacity:0;transform:translate3d(0,7px,0) scale(0.988)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}@keyframes climate-card-dial-bloom{0%{opacity:0;transform:translateZ(0) scale(0.968);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 3%,transparent),0 12px 26px rgba(0,0,0,0.10)}64%{opacity:1;transform:translateZ(0) scale(1.006);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent),0 20px 40px rgba(0,0,0,0.16)}100%{opacity:1;transform:translateZ(0) scale(1);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent),0 18px 38px rgba(0,0,0,0.16)}}@keyframes climate-card-dial-center-bloom{0%{opacity:0;transform:scale(0.975)}100%{opacity:1;transform:scale(1)}}@keyframes climate-card-dial-thumb-pop{0%{transform:translate(-50%,-50%) scale(1)}48%{transform:translate(-50%,-50%) scale(1.16)}76%{transform:translate(-50%,-50%) scale(1.1)}100%{transform:translate(-50%,-50%) scale(1.12)}}";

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

  // src/cards/climate/climate-model.ts
  function escapeSelectorValue(value) {
    if (typeof CSS !== "undefined" && typeof CSS.escape === "function") {
      return CSS.escape(String(value));
    }
    return String(value ?? "").replaceAll("\\", "\\\\").replaceAll('"', '\\"');
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("icon.background")) {
      return "color-mix(in srgb, var(--primary-text-color) 6%, transparent)";
    }
    if (normalizedField.endsWith("dial.background")) {
      return "color-mix(in srgb, var(--primary-text-color) 5%, transparent)";
    }
    if (normalizedField.endsWith("track_color")) {
      return "color-mix(in srgb, var(--primary-text-color) 32%, var(--divider-color))";
    }
    if (normalizedField.endsWith("accent_background")) {
      return "rgba(113, 192, 255, 0.18)";
    }
    if (normalizedField.endsWith("accent_color")) {
      return "var(--primary-text-color)";
    }
    if (normalizedField.endsWith("on_color") || normalizedField.endsWith("icon.color")) {
      return "var(--primary-text-color)";
    }
    if (normalizedField.endsWith("off_color")) {
      return "var(--primary-text-color)";
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function resolveColorInContext(contextNode, value) {
    const rawValue = String(value ?? "").trim();
    if (!rawValue || typeof document === "undefined") {
      return rawValue;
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
    const context = typeof Element !== "undefined" && contextNode instanceof Element ? contextNode.shadowRoot || contextNode : contextNode;
    try {
      (context || document.body || document.documentElement).appendChild(probe);
      const resolved = getComputedStyle(probe).color || rawValue;
      setCachedStaticColor(rawValue, resolved);
      return resolved;
    } finally {
      probe.remove();
    }
  }
  function isUnavailableState(state) {
    return normalizeTextKey(state?.state) === "unavailable";
  }
  function getStepPrecision(step) {
    const text = String(step ?? "");
    if (!text.includes(".")) {
      return 0;
    }
    return text.split(".")[1]?.length ?? 0;
  }
  function parseFiniteClimateNumber(value) {
    return parseFiniteNumericValue(value) ?? Number.NaN;
  }
  function getHassLocale(hass) {
    const raw = hass?.locale?.language || hass?.selectedLanguage || hass?.language || (typeof navigator !== "undefined" ? navigator.language : "");
    const s = String(raw || "").trim();
    if (!s) return "en";
    try {
      Intl.getCanonicalLocales(s);
      return s;
    } catch (_error) {
      return "en";
    }
  }
  function parseEngineOverrideUntil(value) {
    const raw = String(value ?? "").trim();
    if (!raw) {
      return null;
    }
    const parsed = new Date(raw);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  function formatEngineOverrideTime(value, hass) {
    const parsed = parseEngineOverrideUntil(value);
    if (!parsed) {
      return "";
    }
    return getDateTimeFormatter(getHassLocale(hass), { hour: "2-digit", minute: "2-digit" }).format(parsed);
  }
  function getClimateTemperatureUnit(hass) {
    const raw = String(hass?.config?.unit_system?.temperature ?? "").trim();
    if (raw.toUpperCase().includes("F")) {
      return "°F";
    }
    if (raw.toUpperCase().includes("C")) {
      return "°C";
    }
    return "°C";
  }
  function getClimateTemperatureScaleLetter(hass) {
    return getClimateTemperatureUnit(hass).toUpperCase().includes("F") ? "F" : "C";
  }
  function formatTemperature(value, step = 0.5, withUnit = true, hass = null) {
    const n = parseFiniteClimateNumber(value);
    if (!Number.isFinite(n)) {
      const u2 = getClimateTemperatureUnit(hass);
      return withUnit ? `-- ${u2}` : "--";
    }
    const precision = Math.max(0, Math.min(getStepPrecision(step), 2));
    const formatted = formatFiniteNumericValue(n, precision, getHassLocale(hass));
    const u = getClimateTemperatureUnit(hass);
    return withUnit ? `${formatted} ${u}` : formatted;
  }
  function formatTemperatureRangeSummary(low, high, step, hass) {
    if (!Number.isFinite(low) || !Number.isFinite(high)) {
      const u2 = getClimateTemperatureUnit(hass);
      return `-- ${u2}`;
    }
    const a = formatTemperature(low, step, false, hass);
    const b = formatTemperature(high, step, false, hass);
    const u = getClimateTemperatureUnit(hass);
    return `${a} – ${b} ${u}`;
  }
  function getModeMeta(mode) {
    const normalized = normalizeTextKey(mode);
    switch (normalized) {
      case "off":
        return { label: "Off", icon: "mdi:power", accent: "off" };
      case "heat":
      case "heating":
        return { label: "Heat", icon: "mdi:fire", accent: "heat" };
      case "cool":
      case "cooling":
        return { label: "Cool", icon: "mdi:snowflake", accent: "cool" };
      case "heat_cool":
      case "auto":
        return { label: "Auto", icon: "mdi:thermostat-auto", accent: "auto" };
      case "dry":
      case "drying":
        return { label: "Dry", icon: "mdi:water-percent", accent: "dry" };
      case "fan_only":
        return { label: "Fan", icon: "mdi:fan", accent: "fan" };
      default:
        return { label: String(mode ?? ""), icon: "mdi:thermostat", accent: "auto" };
    }
  }
  function getActionMeta(action) {
    const normalized = normalizeTextKey(action);
    switch (normalized) {
      case "heating":
        return { label: "Heating", icon: "mdi:fire", accent: "heat" };
      case "cooling":
        return { label: "Cooling", icon: "mdi:snowflake", accent: "cool" };
      case "drying":
        return { label: "Drying", icon: "mdi:water-percent", accent: "dry" };
      case "fan":
      case "fan_only":
        return { label: "Fan", icon: "mdi:fan", accent: "fan" };
      case "idle":
        return { label: "Idle", icon: "mdi:pause-circle-outline", accent: "off" };
      case "off":
        return { label: "Off", icon: "mdi:power", accent: "off" };
      default:
        return getModeMeta(action);
    }
  }
  function climateDialActionMeta(actionRaw, modeRaw) {
    const modeKey = normalizeTextKey(String(modeRaw || "").trim());
    if (modeKey === "off") {
      const m2 = getModeMeta("off");
      return { icon: m2.icon, label: m2.label, accent: m2.accent };
    }
    const action = String(actionRaw || "").trim();
    if (action) {
      const m2 = getActionMeta(action);
      const accent = m2.accent != null ? m2.accent : getModeMeta(action).accent;
      return { icon: m2.icon || "mdi:thermostat", label: m2.label, accent };
    }
    const mode = String(modeRaw || "").trim();
    const m = getModeMeta(mode);
    return { icon: m.icon || "mdi:thermostat", label: m.label, accent: m.accent };
  }

  // src/cards/climate/climate-dial.ts
  function buildClimateDialModeButtonRows(fragments) {
    const n = fragments.length;
    if (n === 0) {
      return [];
    }
    if (n <= 3) {
      return [fragments];
    }
    if (n === 5 || n === 6) {
      return [fragments.slice(0, 3), fragments.slice(3)];
    }
    const rows = [fragments.slice(0, 2)];
    const rest = fragments.slice(2);
    let i = 0;
    while (i < rest.length) {
      const left = rest.length - i;
      if (left === 4) {
        rows.push(rest.slice(i, i + 2));
        rows.push(rest.slice(i + 2, i + 4));
        i += 4;
      } else if (left <= 3) {
        rows.push(rest.slice(i));
        i = rest.length;
      } else {
        rows.push(rest.slice(i, i + 2));
        i += 2;
      }
    }
    return rows;
  }
  function getClimateDialCenterInsetCss(modeDialButtonCount, tightLayout, compactLayout) {
    const pick = (tightStr, compactStr, regularStr) => tightLayout ? tightStr : compactLayout ? compactStr : regularStr;
    if (modeDialButtonCount === 5 || modeDialButtonCount === 6) {
      return pick("19% 15.5% 19.5% 15.5%", "19.5% 16% 20% 16%", "20% 16% 20.5% 16%");
    }
    if (modeDialButtonCount >= 7) {
      return pick("18.5% 15% 16.5% 15%", "19% 15.5% 17% 15.5%", "19.5% 15.5% 17.5% 15.5%");
    }
    if (modeDialButtonCount === 4) {
      return pick("19.5% 16.5% 20% 16.5%", "20% 16.5% 20.5% 16.5%", "20% 17% 21% 17%");
    }
    if (modeDialButtonCount === 3) {
      return pick("20% 17% 21.5% 17%", "20% 17.5% 22% 17.5%", "20% 17.5% 22.5% 17.5%");
    }
    return pick("20% 16% 20% 16%", "20% 16.5% 20.5% 16.5%", "20% 16.5% 21% 16.5%");
  }
  function getDialValueFromPoint(dial, clientX, clientY, range, step, fallbackValue = null, geometry = null) {
    const rect = geometry || dial.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return Number.isFinite(Number(fallbackValue)) ? Number(fallbackValue) : range.min;
    }
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const distance = Math.sqrt(dx ** 2 + dy ** 2);
    const outerRadius = Math.min(rect.width, rect.height) / 2;
    const innerDeadZone = outerRadius * 0.42;
    if (distance < innerDeadZone && Number.isFinite(Number(fallbackValue))) {
      return Number(fallbackValue);
    }
    const angle = Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
    let normalizedAngle = angle < 0 ? angle + 360 : angle;
    if (normalizedAngle < DIAL_START_ANGLE) {
      normalizedAngle += 360;
    }
    normalizedAngle = clamp(normalizedAngle, DIAL_START_ANGLE, DIAL_END_ANGLE);
    const ratio = (normalizedAngle - DIAL_START_ANGLE) / DIAL_SWEEP;
    const rawValue = range.min + (range.max - range.min) * ratio;
    const safeStep = Number.isFinite(step) && step > 0 ? step : 0.5;
    const rounded = range.min + Math.round((rawValue - range.min) / safeStep) * safeStep;
    return clamp(Number(rounded.toFixed(2)), range.min, range.max);
  }
  function getDialMarkerPosition(angle) {
    const markerRadiusPercent = DIAL_CIRCLE_RADIUS / DIAL_VIEWBOX_SIZE * 100;
    const radians = angle * Math.PI / 180;
    return {
      left: Number((50 + Math.cos(radians) * markerRadiusPercent).toFixed(3)),
      top: Number((50 + Math.sin(radians) * markerRadiusPercent).toFixed(3))
    };
  }

  // src/shared/home-assistant-services.ts
  async function requestHassService(host, hass, domain, service, data = {}, target = null) {
    if (hass?.callService) return target !== null ? hass.callService(domain, service, data, target) : hass.callService(domain, service, data);
    const utils2 = window.NodaliaUtils;
    return utils2?.invokeHomeAssistantService?.call(utils2, host, hass, domain, service, data, target);
  }

  // src/cards/climate/climate-card.ts
  var climateFinite = (value) => typeof value === "number" && Number.isFinite(value);
  var climateRecord = (value) => isObject(value) ? value : {};
  var climateDisplayHass = (value) => {
    if (!isObject(value)) return null;
    const locale = climateRecord(value.locale), config = climateRecord(value.config), units = climateRecord(config.unit_system);
    return { states: {}, ...typeof value.language === "string" ? { language: value.language } : {}, ...typeof value.selectedLanguage === "string" ? { selectedLanguage: value.selectedLanguage } : {}, locale: { ...typeof locale.language === "string" ? { language: locale.language } : {} }, config: { ...typeof config.language === "string" ? { language: config.language } : {}, unit_system: { ...typeof units.temperature === "string" ? { temperature: units.temperature } : {} } } };
  };
  var climatePointerId = (event) => event instanceof PointerEvent ? event.pointerId : null;
  var _lazyNodaliaClimateCard;
  function loadNodaliaClimateCard() {
    if (_lazyNodaliaClimateCard) {
      return _lazyNodaliaClimateCard;
    }
    class NodaliaClimateCard extends HTMLElement {
      static async getConfigElement() {
        if (!customElements.get(EDITOR_TAG) && typeof customElements?.whenDefined === "function") {
          await customElements.whenDefined(EDITOR_TAG);
        }
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["climate"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        if (!hass) return [];
        return [
          window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["climate"],
            label: "Climate — Circular",
            buildConfig: (_hass, selectedEntityId) => ({ entity: selectedEntityId, layout: "circular" })
          }),
          window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["climate"],
            label: "Climate — Compact",
            buildConfig: (_hass, selectedEntityId) => ({ entity: selectedEntityId, layout: "compact" })
          })
        ].filter(Boolean);
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this._generation = 0;
        this._timers = /* @__PURE__ */ new Set();
        this._frames = /* @__PURE__ */ new Set();
        this._scheduleSaveToken = 0;
        this._contextConnection = void 0;
        this._contextAuth = void 0;
        this._contextUser = "";
        this._contextServer = "";
        this._onCancelGesture = this._onCancelGesture.bind(this);
        this._onVisibility = this._onVisibility.bind(this);
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._draftTemperature = /* @__PURE__ */ new Map();
        this._draftTempRange = /* @__PURE__ */ new Map();
        this._draftResetTimer = 0;
        this._temperatureCommitDebounceTimer = 0;
        this._temperatureCommitQueuedValue = null;
        this._temperatureCommitInFlight = false;
        this._temperatureCommitRequiresHvacWake = false;
        this._temperatureCommitRetryCount = 0;
        this._rangeCommitDebounceTimer = 0;
        this._rangeCommitQueuedValue = null;
        this._rangeCommitInFlight = false;
        this._rangeCommitRetryCount = 0;
        this._activeDialDrag = null;
        this._dragWindowListenersAttached = false;
        this._dialDragFrame = 0;
        this._pendingDialDragPoint = null;
        this._pendingRenderAfterDrag = false;
        this._pendingRenderAfterScheduleDrag = false;
        this._selectedRangeThumb = null;
        this._lastDualRangeModeKey = null;
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._entranceAnimationResetTimer = 0;
        this._onShadowClick = this._onShadowClick.bind(this);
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
        this._detachHostHold = () => {
        };
        this._suppressNextClimateTap = false;
        this._scheduleComposerOpen = false;
        this._scheduleComposerDraft = normalizeSetpointScheduleConfig({ enabled: true, slots: [] });
        this._scheduleComposerError = "";
        this._scheduleComposerSaving = false;
        this._scheduleDraftRevision = 0;
        this._scheduleComposerSelectedSlotId = "";
        this._scheduleDragListenersActive = false;
        this._scheduleBlockDragPendingListenersActive = false;
        this._activeScheduleDrag = null;
        this._scheduleBlockDragPending = null;
        this._engineOverride = null;
        this._engineOverrideSignature = "";
        this._engineOverrideInFlight = false;
        this._engineOverrideBusy = false;
        this._lastEngineOverrideCheck = 0;
        this._onWindowSchedulePointerMove = this._onWindowSchedulePointerMove.bind(this);
        this._onWindowSchedulePointerUp = this._onWindowSchedulePointerUp.bind(this);
        this._onWindowScheduleBlockDragMove = this._onWindowScheduleBlockDragMove.bind(this);
        this._onWindowScheduleBlockDragUp = this._onWindowScheduleBlockDragUp.bind(this);
        this._onShadowKeyDown = this._onShadowKeyDown.bind(this);
        this._onShadowInput = this._onShadowInput.bind(this);
        this._onShadowBlur = this._onShadowBlur.bind(this);
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("input", this._onShadowInput);
        this.shadowRoot?.addEventListener("change", this._onShadowInput);
        this.shadowRoot?.addEventListener("blur", this._onShadowBlur, true);
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeyDown);
        this.shadowRoot?.addEventListener("pointerdown", this._onShadowPointerDown);
        this.shadowRoot?.addEventListener("mousedown", this._onShadowMouseDown);
        if (!(typeof window !== "undefined" && typeof window.PointerEvent === "function")) {
          this.shadowRoot?.addEventListener("touchstart", this._onShadowTouchStart, { passive: false });
        }
      }
      _isCurrent(generation) {
        return this.isConnected && generation === this._generation;
      }
      _setTimer(callback, delay) {
        const generation = this._generation;
        const id = window.setTimeout(() => {
          this._timers.delete(id);
          if (this._isCurrent(generation)) callback();
        }, delay);
        this._timers.add(id);
        return id;
      }
      _clearTimer(id) {
        window.clearTimeout(id);
        this._timers.delete(id);
      }
      _requestFrame(callback) {
        const generation = this._generation;
        const id = window.requestAnimationFrame(() => {
          this._frames.delete(id);
          if (this._isCurrent(generation)) callback();
        });
        this._frames.add(id);
        return id;
      }
      _cancelFrame(id) {
        window.cancelAnimationFrame(id);
        this._frames.delete(id);
      }
      _releasePointer(element, id) {
        if (element && id !== null) try {
          if (element.hasPointerCapture(id)) element.releasePointerCapture(id);
        } catch {
        }
      }
      _cancelGestures(render = true) {
        const drag = this._activeDialDrag;
        if (drag) {
          this._activeDialDrag = null;
          this._setDialDraggingState(false, drag.dial);
          this._releasePointer(drag.capture, drag.pointerId);
          const entityId = this._config.entity;
          if (drag.originalTemperature === void 0) this._draftTemperature.delete(entityId);
          else this._draftTemperature.set(entityId, drag.originalTemperature);
          if (drag.originalRange === void 0) this._draftTempRange.delete(entityId);
          else this._draftTempRange.set(entityId, { ...drag.originalRange });
        }
        const scheduleDrag = this._activeScheduleDrag;
        if (scheduleDrag) {
          this._activeScheduleDrag = null;
          this._releasePointer(scheduleDrag.track, scheduleDrag.pointerId);
          const schedule = this._getScheduleComposerDraft();
          const index = schedule.slots.findIndex((slot) => slot.id === scheduleDrag.slotId);
          if (index >= 0) schedule.slots[index] = { ...scheduleDrag.original };
          this._scheduleComposerDraft = normalizeSetpointScheduleConfig(schedule);
          this._touchScheduleDraftRevision();
        }
        this._scheduleBlockDragPending = null;
        this._setDragWindowListeners(false);
        this._setScheduleDragWindowListeners(false);
        this._setScheduleBlockDragPendingListeners(false);
        if (this._dialDragFrame) this._cancelFrame(this._dialDragFrame);
        this._dialDragFrame = 0;
        this._pendingDialDragPoint = null;
        this._pendingRenderAfterDrag = false;
        this._pendingRenderAfterScheduleDrag = false;
        if (render && (drag || scheduleDrag) && this.isConnected) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      _onCancelGesture(event) {
        if (event instanceof PointerEvent) {
          const pointer = this._activeDialDrag?.pointerId ?? this._activeScheduleDrag?.pointerId ?? this._scheduleBlockDragPending?.pointerId;
          if (pointer !== null && pointer !== void 0 && pointer !== event.pointerId) return;
        }
        this._cancelGestures();
      }
      _onVisibility() {
        if (document.hidden) this._cancelGestures();
      }
      _releaseViewWork() {
        this._generation++;
        this._scheduleSaveToken++;
        this._cancelGestures(false);
        for (const id of this._timers) window.clearTimeout(id);
        this._timers.clear();
        for (const id of this._frames) window.cancelAnimationFrame(id);
        this._frames.clear();
        this._draftResetTimer = 0;
        this._temperatureCommitDebounceTimer = 0;
        this._rangeCommitDebounceTimer = 0;
        this._entranceAnimationResetTimer = 0;
        this._temperatureCommitInFlight = false;
        this._rangeCommitInFlight = false;
        this._temperatureCommitQueuedValue = null;
        this._rangeCommitQueuedValue = null;
        this._temperatureCommitRequiresHvacWake = false;
        this._engineOverrideInFlight = false;
        this._engineOverrideBusy = false;
        this._scheduleComposerSaving = false;
        window.NodaliaUtils?.clearDeferTimers?.(this);
        window.NodaliaUtils?.cancelCardZoneTap?.(this);
      }
      _resetContext() {
        this._releaseViewWork();
        this._draftTemperature.clear();
        this._draftTempRange.clear();
        this._temperatureCommitRetryCount = 0;
        this._rangeCommitRetryCount = 0;
        this._selectedRangeThumb = null;
        this._lastDualRangeModeKey = null;
        this._scheduleComposerOpen = false;
        this._scheduleComposerDraft = normalizeSetpointScheduleConfig({ enabled: true, slots: [] });
        this._scheduleComposerError = "";
        this._scheduleComposerSelectedSlotId = "";
        this._touchScheduleDraftRevision();
        this._engineOverride = null;
        this._engineOverrideSignature = "";
        this._lastEngineOverrideCheck = 0;
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this.shadowRoot?.replaceChildren();
      }
      connectedCallback() {
        window.addEventListener("blur", this._onCancelGesture);
        document.addEventListener("visibilitychange", this._onVisibility);
        this._detachHostHold?.();
        this._detachHostHold = typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function" ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
          resolveZone: (event) => {
            const path = event.composedPath();
            if (path.some((node) => node instanceof HTMLElement && node.dataset?.climateAction)) {
              return null;
            }
            if (path.some((node) => node instanceof HTMLElement && node.dataset?.climateControl)) {
              return null;
            }
            if (path.some(
              (node) => node instanceof HTMLElement && (node.classList?.contains("climate-schedule-expanded") || node.classList?.contains("climate-schedule-agenda__track") || node.dataset?.scheduleBlockId || node.dataset?.scheduleResize || node.dataset?.climateScheduleField || node.dataset?.climateScheduleBackdrop === "true")
            )) {
              return null;
            }
            return path.some((node) => node instanceof HTMLElement && node.dataset?.climateCard === "root") ? "body" : null;
          },
          shouldBeginHold: () => {
            const action = String(this._config?.hold_action || "more-info");
            return action !== "none" && Boolean(this._getState());
          },
          onHold: () => {
            this._triggerHaptic();
            this._triggerPressAnimation(this.shadowRoot?.querySelector(".climate-card__content"));
            this._performHoldAction();
          },
          markHoldConsumedClick: () => {
            this._suppressNextClimateTap = true;
            window.NodaliaUtils?.cancelCardZoneTap?.(this);
          },
          releaseHoldConsumedClick: () => {
            this._suppressNextClimateTap = false;
          }
        }) : () => {
        };
        this._animateContentOnNextRender = true;
        if (this._hass && this._config) {
          this._lastRenderSignature = "";
          this._render();
          void this._refreshEngineOverrideState();
        }
      }
      disconnectedCallback() {
        window.removeEventListener("blur", this._onCancelGesture);
        document.removeEventListener("visibilitychange", this._onVisibility);
        this._resetContext();
        this._detachHostHold?.();
        this._detachHostHold = () => {
        };
        window.NodaliaUtils?.cancelCardZoneTap?.(this);
        this._setDragWindowListeners(false);
        this._setScheduleDragWindowListeners(false);
        this._setScheduleBlockDragPendingListeners(false);
        this._activeScheduleDrag = null;
        this._scheduleBlockDragPending = null;
        if (this._activeDialDrag) {
          this._setDialDraggingState(false, this._activeDialDrag.dial);
          this._activeDialDrag = null;
        }
        if (this._draftResetTimer) {
          this._clearTimer(this._draftResetTimer);
          this._draftResetTimer = 0;
        }
        if (this._temperatureCommitDebounceTimer) {
          this._clearTimer(this._temperatureCommitDebounceTimer);
          this._temperatureCommitDebounceTimer = 0;
        }
        if (this._rangeCommitDebounceTimer) {
          this._clearTimer(this._rangeCommitDebounceTimer);
          this._rangeCommitDebounceTimer = 0;
        }
        if (this._entranceAnimationResetTimer) {
          this._clearTimer(this._entranceAnimationResetTimer);
          this._entranceAnimationResetTimer = 0;
        }
        if (this._dialDragFrame) {
          this._cancelFrame(this._dialDragFrame);
          this._dialDragFrame = 0;
        }
        this._pendingDialDragPoint = null;
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
        window.NodaliaUtils?.clearDeferTimers?.(this);
      }
      setConfig(config) {
        this._resetContext();
        const prevEntity = this._config?.entity;
        this._explicitShowCurrentTempChip = isObject(config) && config.show_current_temperature_chip === true;
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        if (prevEntity && prevEntity !== this._config.entity) {
          this._draftTemperature.clear();
          this._draftTempRange.clear();
          this._temperatureCommitQueuedValue = null;
          this._rangeCommitQueuedValue = null;
          if (this._temperatureCommitDebounceTimer) {
            this._clearTimer(this._temperatureCommitDebounceTimer);
            this._temperatureCommitDebounceTimer = 0;
          }
          if (this._rangeCommitDebounceTimer) {
            this._clearTimer(this._rangeCommitDebounceTimer);
            this._rangeCommitDebounceTimer = 0;
          }
          this._selectedRangeThumb = null;
          this._lastDualRangeModeKey = null;
          this._temperatureCommitRequiresHvacWake = false;
          this._engineOverride = null;
          this._engineOverrideSignature = "";
          this._lastEngineOverrideCheck = 0;
        }
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._render();
        void this._refreshEngineOverrideState();
      }
      set hass(hass) {
        const connection = hass?.connection, auth = hass?.auth, user = `${hass?.user?.id ?? ""}:${hass?.user?.is_admin === true}`;
        let server = window.location?.origin ?? "";
        try {
          server = hass?.hassUrl?.("/") ?? server;
        } catch {
        }
        if (connection !== this._contextConnection || auth !== this._contextAuth || user !== this._contextUser || server !== this._contextServer) this._resetContext();
        this._contextConnection = connection;
        this._contextAuth = auth;
        this._contextUser = user;
        this._contextServer = server;
        this._hass = hass;
        if (!this.isConnected) return;
        const currentState = this._getState();
        if (!currentState || isUnavailableState(currentState)) {
          this._releaseViewWork();
          this._draftTemperature.clear();
          this._draftTempRange.clear();
          this._lastRenderSignature = "";
        } else if (this._activeDialDrag && (this._activeDialDrag.kind === "range" !== this._isDualSetpointRange(currentState) || !this._supportsTargetTemperature(currentState))) this._cancelGestures(false);
        void this._refreshEngineOverrideState();
        const entityId = this._config?.entity || "";
        if (entityId && (this._draftTemperature.has(entityId) || this._draftTempRange.has(entityId))) {
          this._syncDraftWithState();
        }
        const nextSignature = this._getRenderSignature(hass);
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          if (this._activeDialDrag) {
            this._pendingRenderAfterDrag = true;
          }
          return;
        }
        this._lastRenderSignature = nextSignature;
        if (this._activeDialDrag) {
          this._pendingRenderAfterDrag = true;
          return;
        }
        if (this._activeScheduleDrag) {
          this._pendingRenderAfterScheduleDrag = true;
          return;
        }
        this._render();
      }
      getCardSize() {
        const showEngineOverride = this._engineOverride?.available === true && this._config?.show_schedule_button !== false;
        if (this._config?.layout === "compact") {
          return showEngineOverride ? 3 : 2;
        }
        return showEngineOverride ? 5 : 4;
      }
      _getRenderSignature(hass = this._hass) {
        const entityId = this._config?.entity || "";
        const state = entityId ? hass?.states?.[entityId] || null : null;
        const attrs = state?.attributes || {};
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          entityId,
          state?.state || "",
          attrs.friendly_name || "",
          attrs.icon || "",
          this._config?.show_entity_picture === true,
          this._config?.entity_picture || attrs.entity_picture_local || attrs.entity_picture || "",
          parseFiniteClimateNumber(attrs.temperature),
          parseFiniteClimateNumber(attrs.current_temperature),
          parseFiniteClimateNumber(attrs.target_temp_high),
          parseFiniteClimateNumber(attrs.target_temp_low),
          attrs.humidity ?? -1,
          attrs.current_humidity ?? -1,
          attrs.hvac_mode || "",
          attrs.hvac_action || "",
          attrs.preset_mode || "",
          attrs.fan_mode || "",
          attrs.swing_mode || "",
          attrs.min_temp,
          attrs.max_temp,
          attrs.target_temp_step,
          attrs.supported_features,
          JSON.stringify(attrs.hvac_modes),
          getHassLocale(hass),
          getClimateTemperatureUnit(hass),
          this._config.language,
          this._config?.layout || "circular",
          `${this._config?.tap_action || ""}|${this._config?.hold_action || ""}|${this._config?.double_tap_action || ""}`,
          Boolean(entityId && (this._draftTemperature.has(entityId) || this._draftTempRange.has(entityId))),
          this._scheduleComposerOpen === true,
          this._scheduleDraftRevision || 0,
          Boolean(this._scheduleComposerDraft?.enabled),
          Array.isArray(this._scheduleComposerDraft?.slots) ? this._scheduleComposerDraft.slots.length : 0,
          this._scheduleComposerError,
          this._scheduleComposerSaving === true,
          this._config?.show_schedule_button !== false,
          this._engineOverrideSignature || "",
          this._engineOverrideBusy === true
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "climate:", values }]);
        }
        return values.join("::");
      }
      _climateScheduleText(key, fallback = "") {
        if (typeof window.NodaliaI18n?.translateClimateSchedule === "function") {
          return window.NodaliaI18n.translateClimateSchedule(
            this._hass,
            this._config?.language ?? "auto",
            key,
            fallback
          );
        }
        return fallback;
      }
      _touchScheduleDraftRevision() {
        this._scheduleDraftRevision = (this._scheduleDraftRevision || 0) + 1;
      }
      _getScheduleComposerDraft() {
        return normalizeSetpointScheduleConfig(this._scheduleComposerDraft);
      }
      _setScheduleComposerDraft(schedule, options = {}) {
        this._scheduleComposerDraft = normalizeSetpointScheduleConfig(schedule);
        this._touchScheduleDraftRevision();
        if (options.render !== false) {
          this._render();
          return;
        }
        this._syncRenderSignature();
      }
      _syncRenderSignature() {
        if (this._hass) {
          this._lastRenderSignature = this._getRenderSignature(this._hass);
        }
      }
      _captureScheduleAgendaScrollState() {
        if (!this._scheduleComposerOpen || !this.shadowRoot) {
          return null;
        }
        const agenda = this.shadowRoot.querySelector(".climate-schedule-agenda");
        if (!(agenda instanceof HTMLElement)) {
          return null;
        }
        return agenda.scrollTop;
      }
      _restoreScheduleAgendaScrollState(scrollTop) {
        if (typeof scrollTop !== "number" || !climateFinite(scrollTop) || scrollTop <= 0) {
          return;
        }
        const apply = () => {
          const agenda = this.shadowRoot?.querySelector(".climate-schedule-agenda");
          if (agenda instanceof HTMLElement) {
            agenda.scrollTop = scrollTop;
          }
        };
        if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
          this._requestFrame(() => {
            this._requestFrame(apply);
          });
          return;
        }
        apply();
      }
      _loadScheduleDraftFromStorage() {
        const storageEntityId = getClimateScheduleStorageEntityId(
          this._config?.entity,
          this._config?.setpoint_schedule_helper
        );
        const rawState = storageEntityId ? String(this._hass?.states?.[storageEntityId]?.state ?? "").trim() : "";
        if (rawState && rawState !== "unknown" && rawState !== "unavailable") {
          return normalizeSetpointScheduleConfig(decodeSetpointScheduleStorageState(rawState));
        }
        const legacy = climateRecord(this._config?.setpoint_schedule);
        if (legacy && (Array.isArray(legacy.slots) ? legacy.slots.length : 0) > 0) {
          return normalizeSetpointScheduleConfig(legacy);
        }
        return normalizeSetpointScheduleConfig({ enabled: true, slots: [] });
      }
      _openScheduleComposer() {
        this._scheduleComposerError = "";
        this._scheduleComposerSaving = false;
        this._scheduleComposerDraft = this._loadScheduleDraftFromStorage();
        this._scheduleComposerOpen = true;
        const loadRevision = this._scheduleDraftRevision || 0;
        const entityId = String(this._config?.entity || "").trim();
        this._lastRenderSignature = "";
        this._render();
        void this._loadNativeScheduleDraft(entityId, loadRevision);
      }
      async _loadNativeScheduleDraft(entityId, loadRevision) {
        const backend = typeof window !== "undefined" ? window.NodaliaBackend : null;
        if (!backend || !entityId || !this._hass) {
          return false;
        }
        const generation = this._generation, hass = this._hass;
        if (!this._isCurrent(generation)) return false;
        try {
          const status = await backend.status(hass, { silent: true });
          if (!this._isCurrent(generation)) return false;
          if (!status?.available || !status.capabilities?.includes("climate_schedules")) {
            return false;
          }
          const result = climateRecord(await backend.getClimateSchedule(hass, entityId));
          if (!this._isCurrent(generation)) return false;
          if (!this._scheduleComposerOpen || entityId !== String(this._config?.entity || "").trim() || loadRevision !== (this._scheduleDraftRevision || 0) || !result?.schedule) {
            return false;
          }
          this._scheduleComposerDraft = normalizeSetpointScheduleConfig(result.schedule);
          this._touchScheduleDraftRevision();
          this._lastRenderSignature = "";
          this._render();
          return true;
        } catch (_error) {
          return false;
        }
      }
      /**
       * Keeps the live override chips in sync with the Engine. Only entities that already have a
       * stored schedule expose them, so plugin-only installs render the card unchanged.
       */
      async _refreshEngineOverrideState(options = {}) {
        const backend = typeof window !== "undefined" ? window.NodaliaBackend : null;
        const entityId = String(this._config?.entity || "").trim();
        if (!this.isConnected || !backend || !this._hass || !entityId || this._engineOverrideInFlight) {
          return false;
        }
        const now = Date.now();
        if (options.force !== true && now - this._lastEngineOverrideCheck < ENGINE_OVERRIDE_REFRESH_MS) {
          return false;
        }
        this._engineOverrideInFlight = true;
        this._lastEngineOverrideCheck = now;
        const generation = this._generation, hass = this._hass;
        if (!this._isCurrent(generation)) return false;
        try {
          const status = await backend.status(hass, { silent: true });
          if (!this._isCurrent(generation)) return false;
          if (!backend.hasCapability(status, "climate_overrides")) {
            return this._applyEngineOverrideState(null);
          }
          const result = climateRecord(await backend.getClimateSchedule(hass, entityId));
          if (!this._isCurrent(generation)) return false;
          const schedule = climateRecord(result.schedule);
          if (!isObject(result.schedule)) {
            return this._applyEngineOverrideState(null);
          }
          const until = parseEngineOverrideUntil(climateRecord(schedule.override).until);
          return this._applyEngineOverrideState({
            available: true,
            until: until && until.getTime() > Date.now() ? until.toISOString() : ""
          });
        } catch (_error) {
          return this._isCurrent(generation) ? this._applyEngineOverrideState(null) : false;
        } finally {
          if (this._isCurrent(generation)) this._engineOverrideInFlight = false;
        }
      }
      _applyEngineOverrideState(next) {
        const signature = next?.available === true ? `1:${next.until || ""}` : "0";
        if (signature === this._engineOverrideSignature) {
          return false;
        }
        this._engineOverrideSignature = signature;
        this._engineOverride = next?.available === true ? next : null;
        if (this._activeDialDrag || this._activeScheduleDrag) {
          if (this._activeDialDrag) {
            this._pendingRenderAfterDrag = true;
          }
          if (this._activeScheduleDrag) {
            this._pendingRenderAfterScheduleDrag = true;
          }
          return true;
        }
        this._lastRenderSignature = "";
        this._render();
        return true;
      }
      async _setEngineOverrideHold(hours = ENGINE_OVERRIDE_HOLD_HOURS) {
        const backend = typeof window !== "undefined" ? window.NodaliaBackend : null;
        const entityId = String(this._config?.entity || "").trim();
        if (!backend || !this._hass || !entityId || this._engineOverrideBusy) {
          return false;
        }
        const state = this._getState();
        const override = { until: new Date(Date.now() + hours * 36e5).toISOString() };
        if (this._isDualSetpointRange(state)) {
          const range = this._getEffectiveTargetLowHigh(state);
          const pair = this._normalizeLowHighPair(range.low, range.high, state);
          if (pair) {
            override.target_temp_low = Number(pair.low);
            override.target_temp_high = Number(pair.high);
          }
        } else {
          const target = parseFiniteClimateNumber(this._getTargetTemperature(state));
          if (climateFinite(target)) {
            override.temperature = Number(target);
          }
        }
        const hass = this._hass;
        return this._runEngineOverrideRequest(() => backend.setClimateOverride(hass, entityId, override));
      }
      async _clearEngineOverride() {
        const backend = typeof window !== "undefined" ? window.NodaliaBackend : null;
        const entityId = String(this._config?.entity || "").trim();
        if (!backend || !this._hass || !entityId || this._engineOverrideBusy) {
          return false;
        }
        const hass = this._hass;
        return this._runEngineOverrideRequest(() => backend.clearClimateOverride(hass, entityId));
      }
      async _runEngineOverrideRequest(request) {
        const generation = this._generation;
        if (!this._isCurrent(generation)) return false;
        this._engineOverrideBusy = true;
        this._lastRenderSignature = "";
        this._render();
        try {
          await request();
          if (!this._isCurrent(generation)) return false;
          this._triggerHaptic("success");
          return true;
        } catch (error) {
          if (!this._isCurrent(generation)) return false;
          if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn("Nodalia Climate Card: the Engine rejected the override change.", error);
          }
          return false;
        } finally {
          if (this._isCurrent(generation)) {
            this._engineOverrideBusy = false;
            await this._refreshEngineOverrideState({ force: true });
            if (this._isCurrent(generation) && this.shadowRoot) {
              this._lastRenderSignature = "";
              this._render();
            }
          }
        }
      }
      _renderEngineOverrideHtml() {
        if (this._engineOverride?.available !== true || this._config?.show_schedule_button === false) {
          return "";
        }
        const applyValues = window.NodaliaUtils?.applyLabelValues || ((text, values) => String(text ?? "").replace(/\{([a-zA-Z0-9_]+)\}/g, (match, token) => Object.prototype.hasOwnProperty.call(values || {}, token) ? String(values[token] ?? "") : match));
        const holdLabel = this._climateScheduleText("override.hold2h", "Hold 2 hours");
        const clearLabel = this._climateScheduleText("override.clear", "Resume schedule");
        const until = String(this._engineOverride.until || "");
        const statusText = until ? applyValues(this._climateScheduleText("override.activeUntil", "Override until {time}"), {
          time: formatEngineOverrideTime(until, this._hass)
        }) : "";
        const busy = this._engineOverrideBusy === true ? "disabled" : "";
        return `
      <div class="climate-card__override${until ? " climate-card__override--active" : ""}">
        <button
          type="button"
          class="climate-card__override-chip${until ? " is-active" : ""}"
          data-climate-action="override-hold"
          title="${escapeHtml(holdLabel)}"
          ${busy}
        >
          <span class="climate-card__override-chip-icon" aria-hidden="true">
            <ha-icon icon="mdi:timer-sand"></ha-icon>
          </span>
          <span class="climate-card__override-chip-copy">
            <span class="climate-card__override-chip-label">${escapeHtml(holdLabel)}</span>
          </span>
        </button>
        ${until ? `
              <button
                type="button"
                class="climate-card__override-chip climate-card__override-chip--clear"
                data-climate-action="override-clear"
                title="${escapeHtml(clearLabel)}"
                ${busy}
              >
                <span class="climate-card__override-chip-icon" aria-hidden="true">
                  <ha-icon icon="mdi:calendar-refresh-outline"></ha-icon>
                </span>
                <span class="climate-card__override-chip-copy">
                  <span class="climate-card__override-chip-label">${escapeHtml(clearLabel)}</span>
                </span>
              </button>
            ` : ""}
        ${statusText ? `<span class="climate-card__override-status"><span class="climate-card__override-status-dot" aria-hidden="true"></span>${escapeHtml(statusText)}</span>` : ""}
      </div>
    `;
      }
      _closeScheduleComposer() {
        this._scheduleSaveToken++;
        this._cancelGestures(false);
        this._scheduleComposerOpen = false;
        this._scheduleComposerError = "";
        this._scheduleComposerSaving = false;
        this._scheduleComposerSelectedSlotId = "";
        this._activeScheduleDrag = null;
        this._scheduleBlockDragPending = null;
        this._setScheduleDragWindowListeners(false);
        this._setScheduleBlockDragPendingListeners(false);
        this._lastRenderSignature = "";
        this._render();
      }
      _setScheduleComposerError(message = "") {
        this._scheduleComposerError = String(message ?? "").trim();
        this._lastRenderSignature = "";
        this._render();
      }
      _renderScheduleComposerErrorHtml() {
        const message = String(this._scheduleComposerError || "").trim();
        if (!message) {
          return "";
        }
        return `
      <div class="climate-schedule-expanded__error" role="alert" aria-live="polite">
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span>${escapeHtml(message)}</span>
      </div>
    `;
      }
      async _postScheduleWebhookPayload(webhookId, body) {
        const id = String(webhookId ?? "").trim();
        if (!id) {
          return false;
        }
        if (this._config?.security?.allow_webhooks_for_non_admin === false && !this._hass?.user?.is_admin) {
          if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn(
              "Nodalia Climate Card: webhook blocked for non-admin user (security.allow_webhooks_for_non_admin=false)."
            );
          }
          return false;
        }
        const post = typeof window !== "undefined" && window.NodaliaUtils && typeof window.NodaliaUtils.postHomeAssistantWebhook === "function" ? window.NodaliaUtils.postHomeAssistantWebhook : null;
        if (!post) {
          return false;
        }
        try {
          const generation = this._generation, hass = this._hass, utils2 = window.NodaliaUtils;
          const result = await post.call(utils2, id, body, hass);
          return this._isCurrent(generation) && Boolean(result);
        } catch (_error) {
          return false;
        }
      }
      _syncScheduleComposerDraftFromDom() {
        if (!this.shadowRoot) {
          return this._getScheduleComposerDraft();
        }
        const schedule = this._getScheduleComposerDraft();
        schedule.enabled = Boolean(
          this.shadowRoot.querySelector('[data-climate-schedule-field="enabled"]')?.checked
        );
        const domPatchById = /* @__PURE__ */ new Map();
        this.shadowRoot.querySelectorAll("[data-schedule-slot-editor]").forEach((editor) => {
          const slotId = String(editor.getAttribute("data-schedule-slot-editor") || "").trim();
          if (!slotId) {
            return;
          }
          const start = String(editor.querySelector('[data-climate-schedule-field="start"]')?.value || "").trim();
          const end = String(editor.querySelector('[data-climate-schedule-field="end"]')?.value || "").trim();
          const temperatureRaw = Number(editor.querySelector('[data-climate-schedule-field="temperature"]')?.value);
          domPatchById.set(slotId, {
            start,
            end,
            temperature: temperatureRaw
          });
        });
        const mergedSlots = schedule.slots.map((slot) => {
          const patch = domPatchById.get(slot.id);
          if (!patch) {
            return slot;
          }
          domPatchById.delete(slot.id);
          return normalizeSetpointScheduleSlot({
            ...slot,
            ...patch
          });
        });
        for (const [slotId, patch] of domPatchById) {
          mergedSlots.push(
            normalizeSetpointScheduleSlot({
              id: slotId,
              ...patch
            })
          );
        }
        schedule.slots = mergedSlots;
        this._scheduleComposerDraft = normalizeSetpointScheduleConfig(schedule);
        this._touchScheduleDraftRevision();
        return this._scheduleComposerDraft;
      }
      _flushScheduleComposerFocusedField() {
        const active = this.shadowRoot?.activeElement;
        if (!(active instanceof HTMLInputElement) || !active.dataset?.climateScheduleField || active.dataset.climateScheduleField === "enabled") {
          return;
        }
        const slotId = String(active.dataset.scheduleSlotId || "").trim();
        const field = String(active.dataset.climateScheduleField || "").trim();
        if (!slotId || !field) {
          return;
        }
        let value = active.value;
        if (field === "temperature") {
          value = Number(value);
          if (!climateFinite(value)) {
            return;
          }
        }
        this._updateScheduleComposerSlot(slotId, { [field]: value }, { render: false });
      }
      async _submitScheduleComposer() {
        if (!this.isConnected || !this._hass || !this.shadowRoot) {
          return;
        }
        if (this._scheduleComposerSaving) return;
        const generation = this._generation, hass = this._hass, config = this._config;
        const token = ++this._scheduleSaveToken;
        const current = () => this._isCurrent(generation) && token === this._scheduleSaveToken;
        const entityId = String(this._config?.entity || "").trim();
        if (!entityId) {
          this._setScheduleComposerError(
            this._climateScheduleText("errors.entityMissing", "Select a climate entity first.")
          );
          return;
        }
        const state = this._getState();
        if (state && this._isDualSetpointRange(state)) {
          this._setScheduleComposerError(
            this._climateScheduleText(
              "errors.dualRangeUnsupported",
              "Weekly schedules are not supported while the thermostat uses a dual heat/cool range."
            )
          );
          return;
        }
        this._flushScheduleComposerFocusedField();
        const schedule = this._syncScheduleComposerDraftFromDom();
        this._scheduleComposerSaving = true;
        this._scheduleComposerError = "";
        this._lastRenderSignature = "";
        this._render();
        const backend = typeof window !== "undefined" ? window.NodaliaBackend : null;
        let nativeSaveError = null;
        if (backend) {
          try {
            const status = await backend.status(hass, { silent: true });
            if (!current()) return;
            if (status?.available && status.capabilities?.includes("climate_schedules")) {
              await backend.setClimateSchedule(hass, entityId, {
                ...schedule,
                week_starts_on: config.setpoint_schedule_week_starts_on === "sunday" ? "sunday" : "monday"
              });
              if (!current()) return;
              this._scheduleComposerSaving = false;
              if (this.isConnected && this.shadowRoot) {
                if (!current()) return;
                this._scheduleComposerDraft = schedule;
                this._triggerHaptic("success");
                this._closeScheduleComposer();
              }
              return;
            }
          } catch (error) {
            if (!current()) return;
            nativeSaveError = error;
            if (typeof console !== "undefined" && typeof console.warn === "function") {
              console.warn("Nodalia Climate Card: native schedule synchronization failed; trying the legacy webhook.", error);
            }
          }
        }
        const webhookId = String(config.setpoint_schedule_webhook || "").trim();
        if (!webhookId) {
          this._scheduleComposerSaving = false;
          this._setScheduleComposerError(
            nativeSaveError ? this._climateScheduleText(
              "errors.nativeFailed",
              "Native schedule save failed. Use an administrator account or configure the legacy fallback."
            ) : this._climateScheduleText(
              "errors.webhookMissing",
              "Install the Nodalia integration or configure the legacy schedule webhook in the card editor."
            )
          );
          return;
        }
        const storageEntityId = getClimateScheduleStorageEntityId(
          entityId,
          config.setpoint_schedule_helper
        );
        const body = buildClimateSetpointScheduleWebhookBody({
          entityId,
          schedule,
          storageEntityId,
          friendlyName: this._getClimateName(state),
          cardVersion: CARD_VERSION
        });
        if (!isSetpointScheduleStorageStateWithinLimit(body.storage_state)) {
          this._scheduleComposerSaving = false;
          this._setScheduleComposerError(
            this._climateScheduleText(
              "errors.storageTooLarge",
              "This schedule is too large for the input_text helper (255 characters). Remove blocks or use Path A automations on disk."
            )
          );
          return;
        }
        if (!current()) return;
        const ok = await this._postScheduleWebhookPayload(webhookId, body);
        if (!current()) return;
        this._scheduleComposerSaving = false;
        if (!this.isConnected || !this.shadowRoot) {
          return;
        }
        if (!ok) {
          this._setScheduleComposerError(
            this._climateScheduleText("errors.webhookFailed", "Could not sync the schedule. Check the webhook and Home Assistant logs.")
          );
          return;
        }
        if (storageEntityId && typeof hass.callService === "function") {
          try {
            await Promise.resolve(
              hass.callService?.("input_text", "set_value", {
                entity_id: storageEntityId,
                value: body.storage_state
              })
            );
          } catch (_error) {
          }
        }
        if (!current()) return;
        this._scheduleComposerDraft = schedule;
        this._triggerHaptic("success");
        this._closeScheduleComposer();
      }
      _updateScheduleComposerSlot(slotId, patch = {}, options = {}) {
        const schedule = this._getScheduleComposerDraft();
        const index = schedule.slots.findIndex((slot) => slot.id === slotId);
        if (index === -1) {
          return;
        }
        schedule.slots[index] = normalizeSetpointScheduleSlot({
          ...schedule.slots[index],
          ...patch
        });
        this._scheduleComposerDraft = normalizeSetpointScheduleConfig(schedule);
        this._touchScheduleDraftRevision();
        if (options.render !== false) {
          this._lastRenderSignature = "";
          this._render();
          return;
        }
        this._patchScheduleBlockDom(slotId);
        this._syncRenderSignature();
      }
      _getScheduleDayTrackElement(day) {
        const dayKey = String(day ?? "").trim();
        if (!dayKey || !this.shadowRoot) {
          return null;
        }
        const track = this.shadowRoot.querySelector(`[data-schedule-day-track="${escapeSelectorValue(dayKey)}"]`);
        return track instanceof HTMLElement ? track : null;
      }
      _patchScheduleBlockDom(slotId) {
        if (!this.shadowRoot || !slotId) {
          return;
        }
        const schedule = this._getScheduleComposerDraft();
        const slot = schedule.slots.find((item) => item.id === slotId);
        if (!slot) {
          return;
        }
        const layout = getSetpointScheduleBlockLayout(slot);
        const block = this.shadowRoot.querySelector(
          `[data-schedule-block-id="${escapeSelectorValue(slotId)}"]`
        );
        if (block instanceof HTMLElement) {
          block.style.setProperty("--block-left", `${layout.left.toFixed(3)}%`);
          block.style.setProperty("--block-width", `${layout.width.toFixed(3)}%`);
          const timeEl = block.querySelector(".climate-schedule-agenda__block-time");
          const tempEl = block.querySelector(".climate-schedule-agenda__block-temp");
          const tempLabel = formatTemperature(
            slot.temperature,
            this._getTemperatureStep(this._getState()),
            true,
            this._hass
          );
          const rangeLabel = `${slot.start}–${slot.end}`;
          if (timeEl) {
            timeEl.textContent = rangeLabel;
          }
          if (tempEl) {
            tempEl.textContent = tempLabel;
          }
          block.title = `${rangeLabel} · ${tempLabel}`;
          block.setAttribute("aria-label", `${rangeLabel}, ${tempLabel}`);
        }
        const editor = this.shadowRoot.querySelector(
          `[data-schedule-slot-editor="${escapeSelectorValue(slotId)}"]`
        );
        if (editor instanceof HTMLElement) {
          const startInput = editor.querySelector('[data-climate-schedule-field="start"]');
          const endInput = editor.querySelector('[data-climate-schedule-field="end"]');
          const tempInput = editor.querySelector('[data-climate-schedule-field="temperature"]');
          const activeEl = this.shadowRoot?.activeElement;
          if (startInput instanceof HTMLInputElement && activeEl !== startInput) {
            startInput.value = slot.start;
          }
          if (endInput instanceof HTMLInputElement && activeEl !== endInput) {
            endInput.value = slot.end;
          }
          if (tempInput instanceof HTMLInputElement && activeEl !== tempInput) {
            tempInput.value = String(slot.temperature);
          }
        }
      }
      _syncScheduleComposerSelectionDom() {
        if (!this.shadowRoot) {
          return;
        }
        const selectedId = this._scheduleComposerSelectedSlotId;
        this.shadowRoot.querySelectorAll("[data-schedule-block-id]").forEach((node) => {
          if (!(node instanceof HTMLElement)) {
            return;
          }
          node.classList.toggle("is-selected", node.dataset.scheduleBlockId === selectedId);
        });
        this.shadowRoot.querySelectorAll("[data-schedule-slot-editor]").forEach((node) => {
          if (!(node instanceof HTMLElement)) {
            return;
          }
          node.classList.toggle("is-visible", node.getAttribute("data-schedule-slot-editor") === selectedId);
        });
      }
      _addScheduleComposerSlot(day = "mon") {
        const schedule = this._getScheduleComposerDraft();
        const gap = findScheduleGapForDay(schedule.slots, day);
        const daySlots = schedule.slots.filter((slot2) => slot2.day === day);
        const fallbackTemp = daySlots.length ? daySlots[daySlots.length - 1]?.temperature ?? 21 : 21;
        const slot = normalizeSetpointScheduleSlot({
          day,
          start: formatScheduleClockMinutes(gap.start),
          end: formatScheduleClockMinutes(gap.end),
          temperature: fallbackTemp
        });
        schedule.slots.push(slot);
        this._scheduleComposerSelectedSlotId = slot.id;
        this._setScheduleComposerDraft(schedule);
      }
      _getScheduleComposerDayOrder() {
        return getSetpointScheduleDayOrder(this._config?.setpoint_schedule_week_starts_on);
      }
      _setScheduleComposerSelectedSlot(slotId) {
        this._scheduleComposerSelectedSlotId = String(slotId ?? "").trim();
        if (this._scheduleComposerOpen && this.shadowRoot?.querySelector("[data-schedule-day-track]")) {
          this._syncScheduleComposerSelectionDom();
          return;
        }
        this._lastRenderSignature = "";
        this._render();
      }
      _setScheduleBlockDragPendingListeners(active) {
        if (typeof window === "undefined") {
          return;
        }
        if (active) {
          if (this._scheduleBlockDragPendingListenersActive) {
            return;
          }
          window.addEventListener("pointermove", this._onWindowScheduleBlockDragMove);
          window.addEventListener("pointerup", this._onWindowScheduleBlockDragUp);
          window.addEventListener("pointercancel", this._onCancelGesture);
          this._scheduleBlockDragPendingListenersActive = true;
          return;
        }
        if (!this._scheduleBlockDragPendingListenersActive) {
          return;
        }
        window.removeEventListener("pointermove", this._onWindowScheduleBlockDragMove);
        window.removeEventListener("pointerup", this._onWindowScheduleBlockDragUp);
        window.removeEventListener("pointercancel", this._onCancelGesture);
        this._scheduleBlockDragPendingListenersActive = false;
      }
      _onWindowScheduleBlockDragMove(event) {
        if (!(event instanceof PointerEvent)) return;
        const pending = this._scheduleBlockDragPending;
        if (!pending) {
          return;
        }
        if (pending.pointerId != null && climatePointerId(event) != null && pending.pointerId !== climatePointerId(event)) {
          return;
        }
        const deltaX = Math.abs(event.clientX - pending.startClientX);
        const deltaY = Math.abs(event.clientY - pending.startClientY);
        if (Math.max(deltaX, deltaY) < SCHEDULE_BLOCK_DRAG_THRESHOLD_PX) {
          return;
        }
        this._scheduleBlockDragPending = null;
        this._setScheduleBlockDragPendingListeners(false);
        event.preventDefault();
        this._startScheduleDrag({
          slotId: pending.slotId,
          mode: "move",
          day: pending.day,
          track: pending.track,
          clientX: pending.startClientX,
          pointerId: pending.pointerId,
          event
        });
        this._applyScheduleDragAtClientX(event.clientX);
      }
      _onWindowScheduleBlockDragUp(event) {
        if (!(event instanceof PointerEvent)) return;
        const pending = this._scheduleBlockDragPending;
        if (!pending) {
          return;
        }
        if (pending.pointerId != null && climatePointerId(event) != null && pending.pointerId !== climatePointerId(event)) {
          return;
        }
        this._scheduleBlockDragPending = null;
        this._setScheduleBlockDragPendingListeners(false);
      }
      _setScheduleDragWindowListeners(active) {
        if (typeof window === "undefined") {
          return;
        }
        if (active) {
          if (this._scheduleDragListenersActive) {
            return;
          }
          window.addEventListener("pointermove", this._onWindowSchedulePointerMove);
          window.addEventListener("pointerup", this._onWindowSchedulePointerUp);
          window.addEventListener("pointercancel", this._onCancelGesture);
          this._scheduleDragListenersActive = true;
          return;
        }
        if (!this._scheduleDragListenersActive) {
          return;
        }
        window.removeEventListener("pointermove", this._onWindowSchedulePointerMove);
        window.removeEventListener("pointerup", this._onWindowSchedulePointerUp);
        window.removeEventListener("pointercancel", this._onCancelGesture);
        this._scheduleDragListenersActive = false;
      }
      _applyScheduleDragAtClientX(clientX) {
        const drag = this._activeScheduleDrag;
        if (!drag?.slotId) {
          return;
        }
        const track = this._getScheduleDayTrackElement(drag.day);
        if (!track) {
          return;
        }
        drag.track = track;
        const schedule = this._getScheduleComposerDraft();
        const slot = schedule.slots.find((item) => item.id === drag.slotId);
        if (!slot) {
          return;
        }
        const pointerMinutes = scheduleMinutesFromTrackClientX(track, clientX);
        const initialStart = drag.initialStart;
        const initialEnd = drag.initialEnd;
        const duration = Math.max(initialEnd - initialStart, SCHEDULE_MIN_BLOCK_MINUTES);
        const dragPatch = {};
        if (drag.mode === "move") {
          let start = snapScheduleTimelineMinutes(pointerMinutes - drag.pointerOffsetMinutes);
          let end = start + duration;
          if (end > SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1) {
            end = SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1;
            start = Math.max(0, end - duration);
          }
          dragPatch.start = formatScheduleClockMinutes(start);
          dragPatch.end = formatScheduleClockMinutes(end);
        } else if (drag.mode === "resize-start") {
          let start = snapScheduleTimelineMinutes(pointerMinutes);
          const end = initialEnd;
          if (end - start < SCHEDULE_MIN_BLOCK_MINUTES) {
            start = Math.max(0, end - SCHEDULE_MIN_BLOCK_MINUTES);
          }
          dragPatch.start = formatScheduleClockMinutes(start);
          dragPatch.end = formatScheduleClockMinutes(end);
        } else if (drag.mode === "resize-end") {
          const start = initialStart;
          let end = snapScheduleTimelineMinutes(pointerMinutes);
          if (end - start < SCHEDULE_MIN_BLOCK_MINUTES) {
            end = Math.min(SETPOINT_SCHEDULE_MINUTES_PER_DAY - 1, start + SCHEDULE_MIN_BLOCK_MINUTES);
          }
          dragPatch.start = formatScheduleClockMinutes(start);
          dragPatch.end = formatScheduleClockMinutes(end);
        }
        if (!Object.keys(dragPatch).length) {
          return;
        }
        this._updateScheduleComposerSlot(drag.slotId, dragPatch, { render: false });
      }
      _startScheduleDrag(options) {
        const {
          slotId,
          mode,
          day,
          track,
          clientX,
          pointerId = null,
          event = null
        } = options;
        const schedule = this._getScheduleComposerDraft();
        const slot = schedule.slots.find((item) => item.id === slotId);
        const resolvedTrack = track instanceof HTMLElement ? track : this._getScheduleDayTrackElement(day || slot?.day);
        if (!slot || !resolvedTrack) {
          return false;
        }
        const layout = getSetpointScheduleBlockLayout(slot);
        const pointerMinutes = scheduleMinutesFromTrackClientX(resolvedTrack, clientX);
        this._activeScheduleDrag = {
          slotId,
          mode,
          day: slot.day,
          track: resolvedTrack,
          pointerId,
          initialStart: layout.start,
          initialEnd: layout.end,
          pointerOffsetMinutes: mode === "move" ? pointerMinutes - layout.start : 0,
          original: { ...slot }
        };
        this._scheduleComposerSelectedSlotId = slotId;
        this._syncScheduleComposerSelectionDom();
        this._setScheduleDragWindowListeners(true);
        if (event && typeof resolvedTrack.setPointerCapture === "function" && climatePointerId(event) != null) {
          try {
            resolvedTrack.setPointerCapture(event instanceof PointerEvent ? event.pointerId : 0);
          } catch (_error) {
          }
        }
        return true;
      }
      _finishScheduleDrag(event = null) {
        const drag = this._activeScheduleDrag;
        if (!drag) {
          return;
        }
        const track = drag.track instanceof HTMLElement ? drag.track : this._getScheduleDayTrackElement(drag.day);
        if (track instanceof HTMLElement && event instanceof PointerEvent && typeof track.releasePointerCapture === "function") {
          try {
            if (track.hasPointerCapture?.(event.pointerId)) {
              track.releasePointerCapture(event.pointerId);
            }
          } catch (_error) {
          }
        }
        this._activeScheduleDrag = null;
        this._setScheduleDragWindowListeners(false);
        if (this._pendingRenderAfterScheduleDrag) {
          this._pendingRenderAfterScheduleDrag = false;
          this._lastRenderSignature = "";
          this._render();
          return;
        }
        this._lastRenderSignature = "";
        this._render();
      }
      _onWindowSchedulePointerMove(event) {
        if (!(event instanceof PointerEvent)) return;
        const drag = this._activeScheduleDrag;
        if (!drag) {
          return;
        }
        if (drag.pointerId != null && climatePointerId(event) != null && drag.pointerId !== climatePointerId(event)) {
          return;
        }
        event.preventDefault();
        this._applyScheduleDragAtClientX(event.clientX);
      }
      _onWindowSchedulePointerUp(event) {
        if (!(event instanceof PointerEvent)) return;
        const drag = this._activeScheduleDrag;
        if (!drag) {
          return;
        }
        if (drag.pointerId != null && climatePointerId(event) != null && drag.pointerId !== climatePointerId(event)) {
          return;
        }
        this._applyScheduleDragAtClientX(event.clientX);
        this._finishScheduleDrag(event);
      }
      _handleScheduleComposerPointerDown(event, path) {
        if (!this._scheduleComposerOpen || event.button !== 0) {
          return false;
        }
        if (path.some(
          (node) => node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement || node instanceof HTMLSelectElement || node instanceof HTMLButtonElement
        )) {
          return false;
        }
        const resizeHandle = path.find(
          (node) => node instanceof HTMLElement && Boolean(node.dataset?.scheduleResize)
        );
        if (resizeHandle instanceof HTMLElement) {
          const slotId = String(resizeHandle.dataset.scheduleSlotId || "").trim();
          const mode = String(resizeHandle.dataset.scheduleResize || "").trim();
          const track = path.find(
            (node) => node instanceof HTMLElement && Boolean(node.dataset?.scheduleDayTrack)
          );
          const day = String((track instanceof HTMLElement ? track.dataset.scheduleDayTrack : "") || "").trim();
          if (slotId && track instanceof HTMLElement && day && (mode === "start" || mode === "end")) {
            event.preventDefault();
            event.stopPropagation();
            this._scheduleBlockDragPending = null;
            this._setScheduleBlockDragPendingListeners(false);
            this._startScheduleDrag({
              slotId,
              mode: mode === "start" ? "resize-start" : "resize-end",
              day,
              track,
              clientX: event.clientX,
              pointerId: climatePointerId(event),
              event
            });
            return true;
          }
        }
        const block = path.find(
          (node) => node instanceof HTMLElement && Boolean(node.dataset?.scheduleBlockId)
        );
        if (block instanceof HTMLElement) {
          const slotId = String(block.dataset.scheduleBlockId || "").trim();
          const track = path.find(
            (node) => node instanceof HTMLElement && Boolean(node.dataset?.scheduleDayTrack)
          );
          const day = String((track instanceof HTMLElement ? track.dataset.scheduleDayTrack : "") || "").trim();
          if (slotId && track instanceof HTMLElement && day) {
            event.preventDefault();
            event.stopPropagation();
            this._setScheduleComposerSelectedSlot(slotId);
            this._scheduleBlockDragPending = {
              slotId,
              day,
              track,
              startClientX: event.clientX,
              startClientY: event.clientY,
              pointerId: climatePointerId(event)
            };
            this._setScheduleBlockDragPendingListeners(true);
            return true;
          }
        }
        return false;
      }
      _removeScheduleComposerSlot(slotId) {
        const schedule = this._getScheduleComposerDraft();
        schedule.slots = schedule.slots.filter((slot) => slot.id !== slotId);
        if (this._scheduleComposerSelectedSlotId === slotId) {
          this._scheduleComposerSelectedSlotId = "";
        }
        this._setScheduleComposerDraft(schedule);
      }
      _setScheduleComposerEnabled(enabled) {
        const schedule = this._getScheduleComposerDraft();
        schedule.enabled = enabled === true;
        this._setScheduleComposerDraft(schedule);
      }
      getGridOptions() {
        const showEngineOverride = this._engineOverride?.available === true && this._config?.show_schedule_button !== false;
        if (this._config?.layout === "compact") {
          return {
            rows: "auto",
            columns: "full",
            min_rows: showEngineOverride ? 3 : 2,
            min_columns: 2
          };
        }
        return {
          rows: "auto",
          columns: "full",
          min_rows: showEngineOverride ? 6 : 5,
          min_columns: 7
        };
      }
      _getConfiguredGridRows() {
        const numericRows = Number(climateRecord(this._config?.grid_options).rows);
        return climateFinite(numericRows) ? numericRows : null;
      }
      _getConfiguredGridColumns() {
        const numericColumns = Number(climateRecord(this._config?.grid_options).columns);
        return climateFinite(numericColumns) ? numericColumns : null;
      }
      _getCompactLevel() {
        const configuredRows = this._getConfiguredGridRows();
        const configuredColumns = this._getConfiguredGridColumns();
        if (configuredRows !== null && configuredRows <= 3 || configuredColumns !== null && configuredColumns <= 4) {
          return "tight";
        }
        if (configuredRows !== null && configuredRows <= 4 || configuredColumns !== null && configuredColumns <= 6) {
          return "compact";
        }
        return "default";
      }
      _getState() {
        return this._config?.entity ? this._hass?.states?.[this._config.entity] || null : null;
      }
      _syncDraftWithState() {
        const state = this._getState();
        const entityId = this._config?.entity;
        if (!entityId || !state) {
          return;
        }
        if (this._isDualSetpointRange(state)) {
          if (!this._draftTempRange.has(entityId)) {
            this._draftTemperature.delete(entityId);
            return;
          }
          const step = this._getTemperatureStep(state);
          const tol = Math.max(0.05, Math.min(step / 2, 0.25));
          const draft = this._draftTempRange.get(entityId);
          const al = parseFiniteClimateNumber(state.attributes?.target_temp_low);
          const ah = parseFiniteClimateNumber(state.attributes?.target_temp_high);
          if (climateFinite(al) && climateFinite(ah) && draft && climateFinite(draft.low) && climateFinite(draft.high) && Math.abs(al - draft.low) <= tol && Math.abs(ah - draft.high) <= tol) {
            this._clearTemperatureDraft(entityId);
          }
          this._draftTemperature.delete(entityId);
          return;
        }
        this._draftTempRange.delete(entityId);
        if (!this._draftTemperature.has(entityId)) {
          return;
        }
        const actualTemperature = parseFiniteClimateNumber(state.attributes?.temperature);
        const draftTemperature = Number(this._draftTemperature.get(entityId));
        const tolerance = this._getTemperatureSyncTolerance(state);
        if (climateFinite(actualTemperature) && Math.abs(actualTemperature - draftTemperature) <= tolerance) {
          this._clearTemperatureDraft(entityId);
        }
      }
      _clearTemperatureDraft(entityId = this._config?.entity) {
        if (entityId) {
          this._draftTemperature.delete(entityId);
          this._draftTempRange.delete(entityId);
        }
        this._temperatureCommitQueuedValue = null;
        this._rangeCommitQueuedValue = null;
        this._temperatureCommitRetryCount = 0;
        this._rangeCommitRetryCount = 0;
        this._temperatureCommitRequiresHvacWake = false;
        if (this._draftResetTimer) {
          this._clearTimer(this._draftResetTimer);
          this._draftResetTimer = 0;
        }
        if (this._temperatureCommitDebounceTimer) {
          this._clearTimer(this._temperatureCommitDebounceTimer);
          this._temperatureCommitDebounceTimer = 0;
        }
        if (this._rangeCommitDebounceTimer) {
          this._clearTimer(this._rangeCommitDebounceTimer);
          this._rangeCommitDebounceTimer = 0;
        }
      }
      _getClimateName(state) {
        return this._config?.name || state?.attributes?.friendly_name || this._config?.entity || "Climate";
      }
      _getClimateIcon(state) {
        return this._config?.icon || state?.attributes?.icon || "mdi:thermostat";
      }
      _getEntityPicture(state) {
        if (this._config?.show_entity_picture !== true) {
          return "";
        }
        return String(
          this._config?.entity_picture || state?.attributes?.entity_picture_local || state?.attributes?.entity_picture || ""
        ).trim();
      }
      _getTemperatureRange(state) {
        const min = parseFiniteClimateNumber(state?.attributes?.min_temp);
        const max = parseFiniteClimateNumber(state?.attributes?.max_temp);
        if (climateFinite(min) && climateFinite(max) && min < max) {
          return {
            min,
            max
          };
        }
        return {
          min: 10,
          max: 30
        };
      }
      _getTemperatureStep(state) {
        const step = Number(state?.attributes?.target_temp_step);
        return climateFinite(step) && step > 0 ? step : 0.5;
      }
      /**
       * `heat_cool` with both range bounds and no single `temperature` (Ecobee-style): dual-handle dial.
       * If only one of low/high is finite, falls back to single-setpoint behaviour (`_isDualSetpointRange` false).
       * Inverted low/high from an integration is still detected here; `_normalizeLowHighPair` swaps before commit.
       */
      _isDualSetpointRange(state) {
        if (!state?.attributes) {
          return false;
        }
        const attrs = state.attributes;
        if (climateFinite(parseFiniteClimateNumber(attrs.temperature))) {
          return false;
        }
        if (normalizeTextKey(this._getCurrentMode(state)) !== "heat_cool") {
          return false;
        }
        const low = parseFiniteClimateNumber(attrs.target_temp_low);
        const high = parseFiniteClimateNumber(attrs.target_temp_high);
        return climateFinite(low) && climateFinite(high);
      }
      /** Minimum span between low and high (at least 1° in entity units, never below `target_temp_step`). */
      _getHeatCoolMinGap(state) {
        const step = this._getTemperatureStep(state);
        return Math.max(1, step);
      }
      _clampRangeLowCandidate(rawValue, high, state) {
        if (!state || !climateFinite(high)) {
          return null;
        }
        const range = this._getTemperatureRange(state);
        const gap = this._getHeatCoolMinGap(state);
        const maxLow = high - gap;
        if (!climateFinite(maxLow) || maxLow < range.min) {
          return null;
        }
        const n = this._normalizeTemperatureValue(rawValue, state);
        return clamp(n, range.min, maxLow);
      }
      _clampRangeHighCandidate(rawValue, low, state) {
        if (!state || !climateFinite(low)) {
          return null;
        }
        const range = this._getTemperatureRange(state);
        const gap = this._getHeatCoolMinGap(state);
        const minHigh = low + gap;
        if (!climateFinite(minHigh) || minHigh > range.max) {
          return null;
        }
        const n = this._normalizeTemperatureValue(rawValue, state);
        return clamp(n, minHigh, range.max);
      }
      _getEffectiveTargetLowHigh(state) {
        const entityId = this._config?.entity;
        const draft = entityId ? this._draftTempRange.get(entityId) : void 0;
        if (draft) return { ...draft };
        const attrs = state?.attributes || {};
        return {
          low: parseFiniteClimateNumber(attrs.target_temp_low),
          high: parseFiniteClimateNumber(attrs.target_temp_high)
        };
      }
      _normalizeLowHighPair(low, high, state) {
        const lo = this._normalizeTemperatureValue(low, state);
        const hi = this._normalizeTemperatureValue(high, state);
        if (!climateFinite(lo) || !climateFinite(hi)) {
          return null;
        }
        let a = lo;
        let b = hi;
        if (b < a) {
          [a, b] = [b, a];
        }
        const range = this._getTemperatureRange(state);
        const gap = this._getHeatCoolMinGap(state);
        if (b - a < gap) {
          b = Math.min(range.max, a + gap);
          b = this._normalizeTemperatureValue(b, state);
          if (b - a < gap) {
            a = Math.max(range.min, b - gap);
            a = this._normalizeTemperatureValue(a, state);
          }
        }
        return { low: a, high: b };
      }
      _getTemperatureSyncTolerance(state) {
        const step = this._getTemperatureStep(state);
        return Math.max(0.05, Math.min(step / 2, 0.2));
      }
      _normalizeTemperatureValue(value, state = this._getState()) {
        if (!state) {
          return Number(value);
        }
        const range = this._getTemperatureRange(state);
        const step = this._getTemperatureStep(state);
        const nextValue = clamp(Number(value), range.min, range.max);
        const rounded = range.min + Math.round((nextValue - range.min) / step) * step;
        return Number(rounded.toFixed(Math.max(1, getStepPrecision(step))));
      }
      _supportsTargetTemperature(state) {
        const attrs = state?.attributes || {};
        if (climateFinite(parseFiniteClimateNumber(attrs.temperature))) {
          return true;
        }
        if (this._isDualSetpointRange(state)) {
          return true;
        }
        return climateFinite(parseFiniteClimateNumber(attrs.min_temp)) && climateFinite(parseFiniteClimateNumber(attrs.max_temp));
      }
      _supportsTargetTemperatureControl(state) {
        const features = Number(state?.attributes?.supported_features);
        if (climateFinite(features)) {
          return Boolean(features & 1 || features & 2);
        }
        return this._supportsTargetTemperature(state);
      }
      /**
       * Reported target temperature for single-setpoint modes, or mid-point while dragging dual range.
       * Returns `null` when the integration exposes no active setpoint (e.g. Ecobee `heat_cool` with
       * `temperature` / `target_temp_low` / `target_temp_high` all unset) — callers must not invent a fallback.
       */
      _getTargetTemperature(state) {
        const entityId = this._config?.entity;
        if (entityId && this._draftTemperature.has(entityId)) {
          return Number(this._draftTemperature.get(entityId));
        }
        if (entityId && this._isDualSetpointRange(state) && this._draftTempRange.has(entityId)) {
          const pair = this._draftTempRange.get(entityId);
          if (pair && climateFinite(pair.low) && climateFinite(pair.high)) {
            return Number(((pair.high + pair.low) / 2).toFixed(2));
          }
        }
        const attrs = state?.attributes || {};
        const direct = parseFiniteClimateNumber(attrs.temperature);
        if (climateFinite(direct)) {
          return direct;
        }
        const high = parseFiniteClimateNumber(attrs.target_temp_high);
        const low = parseFiniteClimateNumber(attrs.target_temp_low);
        if (climateFinite(high) && climateFinite(low)) {
          return Number(((high + low) / 2).toFixed(1));
        }
        return null;
      }
      _getCurrentTemperature(state) {
        const current = parseFiniteClimateNumber(state?.attributes?.current_temperature);
        return climateFinite(current) ? current : null;
      }
      _getCurrentHumidity(state) {
        const humidity = Number(state?.attributes?.current_humidity);
        return climateFinite(humidity) ? humidity : null;
      }
      _getCurrentMode(state) {
        return String(state?.attributes?.hvac_mode || state?.state || "").trim();
      }
      _getCurrentAction(state) {
        return String(state?.attributes?.hvac_action || "").trim();
      }
      _getOrderedModeOptions(state) {
        const rawModes = Array.isArray(state?.attributes?.hvac_modes) ? state.attributes.hvac_modes.map((item) => String(item || "").trim()).filter(Boolean) : [];
        const uniqueModes = [...new Set(rawModes)];
        const preferredOrder = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only"];
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        return uniqueModes.filter((mode) => normalizeTextKey(mode) !== "off").sort((left, right) => {
          const leftIndex = preferredOrder.indexOf(normalizeTextKey(left));
          const rightIndex = preferredOrder.indexOf(normalizeTextKey(right));
          const safeLeft = leftIndex === -1 ? Number.MAX_SAFE_INTEGER : leftIndex;
          const safeRight = rightIndex === -1 ? Number.MAX_SAFE_INTEGER : rightIndex;
          return safeLeft - safeRight || left.localeCompare(right, sortLoc);
        });
      }
      _getPreferredOnMode(state) {
        const allModes = Array.isArray(state?.attributes?.hvac_modes) ? state.attributes.hvac_modes.map((item) => String(item || "").trim()).filter(Boolean) : [];
        const modeSet = new Set(allModes.map((mode) => normalizeTextKey(mode)));
        if (modeSet.has("heat_cool")) {
          return "heat_cool";
        }
        if (modeSet.has("heat")) {
          return "heat";
        }
        if (modeSet.has("cool")) {
          return "cool";
        }
        if (modeSet.has("auto")) {
          return "auto";
        }
        if (modeSet.has("dry")) {
          return "dry";
        }
        if (modeSet.has("fan_only")) {
          return "fan_only";
        }
        return allModes.find((mode) => normalizeTextKey(mode) !== "off") || "heat";
      }
      _isOff(state) {
        return normalizeTextKey(this._getCurrentMode(state)) === "off";
      }
      /**
       * Some integrations leave `attributes.hvac_mode` non-off while `state` is already `off`.
       * Off-null setpoint wake and similar paths must still treat the entity as shut off.
       */
      _isEffectiveClimateOff(state) {
        if (!state) {
          return false;
        }
        if (normalizeTextKey(String(state.state ?? "").trim()) === "off") {
          return true;
        }
        return this._isOff(state);
      }
      /**
       * Ecobee-style: indoor temp known, but no published single or dual setpoints yet.
       * Used by step buttons without treating `current_temperature` as a visible target.
       */
      _isNullSetpointFromCurrentState(state) {
        if (!state?.attributes || isUnavailableState(state)) {
          return false;
        }
        const attrs = state.attributes;
        if (climateFinite(parseFiniteClimateNumber(attrs.temperature))) {
          return false;
        }
        const low = parseFiniteClimateNumber(attrs.target_temp_low);
        const high = parseFiniteClimateNumber(attrs.target_temp_high);
        if (climateFinite(low) || climateFinite(high)) {
          return false;
        }
        return climateFinite(parseFiniteClimateNumber(attrs.current_temperature));
      }
      _isOffNullSetpointState(state) {
        return this._isEffectiveClimateOff(state) && this._isNullSetpointFromCurrentState(state);
      }
      /**
       * HVAC mode to enable before `set_temperature` when creating a setpoint from current temperature.
       * Order: heat → cool → heat_cool (Better Thermostat / Ecobee-friendly; differs from `_getPreferredOnMode` toggle order).
       */
      _getSetpointWakeHvacMode(state) {
        const modeSet = new Set(
          (Array.isArray(state?.attributes?.hvac_modes) ? state.attributes.hvac_modes : []).map((item) => normalizeTextKey(String(item || "").trim())).filter(Boolean)
        );
        for (const candidate of ["heat", "cool", "heat_cool"]) {
          if (modeSet.has(candidate)) {
            return candidate;
          }
        }
        return null;
      }
      _supportsNullSetpointCreation(state) {
        if (!this._isNullSetpointFromCurrentState(state)) {
          return false;
        }
        if (!this._supportsTargetTemperatureControl(state)) {
          return false;
        }
        const { min, max } = this._getTemperatureRange(state);
        return climateFinite(min) && climateFinite(max) && min < max;
      }
      _supportsOffNullSetpointWake(state) {
        return this._isOffNullSetpointState(state) && this._supportsNullSetpointCreation(state);
      }
      _getStateLabel(state) {
        const action = this._getCurrentAction(state);
        const hass = this._hass ?? climateDisplayHass(window.NodaliaI18n?.resolveHass?.(null));
        const langCfg = this._config?.language ?? "auto";
        if (window.NodaliaI18n?.translateClimateHvacLabel) {
          const raw = action || this._getCurrentMode(state);
          return window.NodaliaI18n.translateClimateHvacLabel(hass, langCfg, raw, Boolean(action));
        }
        if (action) {
          return getActionMeta(action).label;
        }
        return getModeMeta(this._getCurrentMode(state)).label;
      }
      _getAccentColor(state) {
        const styles = this._config?.styles || DEFAULT_CONFIG.styles;
        const dialStyles = styles.dial || DEFAULT_CONFIG.styles.dial;
        const { accent } = climateDialActionMeta(this._getCurrentAction(state), this._getCurrentMode(state));
        switch (accent) {
          case "heat":
            return dialStyles.heat_color;
          case "cool":
            return dialStyles.cool_color;
          case "dry":
            return dialStyles.dry_color;
          case "fan":
            return dialStyles.fan_color;
          case "auto":
            return dialStyles.auto_color;
          default:
            return dialStyles.off_color;
        }
      }
      _setClimateService(service, data = {}, hass = this._hass, entityId = this._config.entity) {
        if (!this.isConnected || !hass || !entityId || isUnavailableState(hass.states[entityId])) {
          return Promise.resolve();
        }
        const fullService = `climate.${service}`;
        if (!this._isServiceAllowed(fullService)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Climate Card", fullService);
          return Promise.resolve();
        }
        const promise = requestHassService(this, hass, "climate", service, { entity_id: entityId, ...data });
        void promise.catch((error) => console.warn("Nodalia Climate Card: service failed", service, error));
        return promise;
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
        const domains = Array.isArray(security.allowed_service_domains) ? security.allowed_service_domains.map((item) => String(item || "").trim().toLowerCase()).filter(Boolean) : [];
        const services = Array.isArray(security.allowed_services) ? security.allowed_services.map((item) => String(item || "").trim().toLowerCase()).filter(Boolean) : [];
        if (!domains.length && !services.length) {
          return false;
        }
        return services.includes(normalizedService) || domains.includes(domain ?? "");
      }
      _setHvacMode(mode) {
        if (!mode) {
          return;
        }
        void this._setClimateService("set_hvac_mode", {
          hvac_mode: mode
        });
      }
      _toggleClimate(state) {
        if (this._isOff(state) || isUnavailableState(state)) {
          this._setHvacMode(this._getPreferredOnMode(state));
          return;
        }
        this._setHvacMode("off");
      }
      _queueTemperatureCommit(value, options = {}) {
        const state = this._getState();
        if (!state || isUnavailableState(state) || this._isDualSetpointRange(state)) {
          return null;
        }
        const offNullWake = options.hvacWake === true && this._isOffNullSetpointState(state) && this._supportsOffNullSetpointWake(state);
        if (!this._supportsTargetTemperature(state) && !offNullWake) {
          return null;
        }
        this._temperatureCommitRequiresHvacWake = Boolean(offNullWake);
        const normalized = this._normalizeTemperatureValue(value, state);
        const entityId = this._config?.entity;
        if (!entityId || !climateFinite(normalized)) {
          return null;
        }
        if (this._rangeCommitDebounceTimer) {
          this._clearTimer(this._rangeCommitDebounceTimer);
          this._rangeCommitDebounceTimer = 0;
        }
        this._draftTemperature.set(entityId, normalized);
        this._temperatureCommitQueuedValue = normalized;
        this._temperatureCommitRetryCount = 0;
        if (options.render !== false) {
          this._render();
        }
        if (options.immediate === true) {
          void this._flushQueuedTemperatureCommit();
          return normalized;
        }
        if (this._temperatureCommitDebounceTimer) {
          this._clearTimer(this._temperatureCommitDebounceTimer);
        }
        this._temperatureCommitDebounceTimer = this._setTimer(() => {
          this._temperatureCommitDebounceTimer = 0;
          void this._flushQueuedTemperatureCommit();
        }, STEP_BUTTON_COMMIT_DEBOUNCE);
        this._scheduleDraftReset();
        return normalized;
      }
      async _flushQueuedTemperatureCommit() {
        const entityId = this._config?.entity;
        if (!entityId) {
          return;
        }
        const generation = this._generation, hass = this._hass;
        if (!this._isCurrent(generation)) return;
        const state = this._getState();
        if (!state || isUnavailableState(state) || this._isDualSetpointRange(state)) {
          return;
        }
        if (this._temperatureCommitDebounceTimer) {
          this._clearTimer(this._temperatureCommitDebounceTimer);
          this._temperatureCommitDebounceTimer = 0;
        }
        if (this._temperatureCommitInFlight) {
          return;
        }
        const target = Number(
          this._temperatureCommitQueuedValue ?? this._draftTemperature.get(entityId)
        );
        if (!climateFinite(target)) {
          return;
        }
        this._temperatureCommitQueuedValue = null;
        this._temperatureCommitInFlight = true;
        let serviceFailed = false;
        const hvacWake = this._temperatureCommitRequiresHvacWake;
        this._temperatureCommitRequiresHvacWake = false;
        let wakeMode = null;
        try {
          if (hvacWake) {
            wakeMode = this._getSetpointWakeHvacMode(state);
            if (wakeMode) {
              await Promise.resolve(this._setClimateService("set_hvac_mode", {
                hvac_mode: wakeMode
              }, hass, entityId));
              if (!this._isCurrent(generation)) {
                return;
              }
            } else if (typeof console !== "undefined" && typeof console.debug === "function") {
              console.debug("Nodalia Climate Card: committing setpoint without HVAC wake mode.");
            }
          }
          if (!serviceFailed) {
            await Promise.resolve(this._setClimateService("set_temperature", {
              temperature: target,
              ...wakeMode ? { hvac_mode: wakeMode } : {}
            }, hass, entityId));
            if (!this._isCurrent(generation)) {
              return;
            }
          }
        } catch (_error) {
          if (!this._isCurrent(generation)) return;
          serviceFailed = true;
          this._temperatureCommitQueuedValue = target;
        } finally {
          if (this._isCurrent(generation)) {
            this._temperatureCommitInFlight = false;
            if (serviceFailed) {
              this._temperatureCommitRequiresHvacWake = Boolean(hvacWake);
              this._scheduleDraftReset();
            } else {
              const queuedRaw = this._temperatureCommitQueuedValue;
              const queuedValue = queuedRaw === null || queuedRaw === void 0 ? Number.NaN : Number(queuedRaw);
              if (climateFinite(queuedValue) && Math.abs(queuedValue - target) > 1e-3) {
                void this._flushQueuedTemperatureCommit();
              } else {
                if (climateFinite(queuedValue) && Math.abs(queuedValue - target) <= 1e-3) {
                  this._temperatureCommitQueuedValue = null;
                }
                if (this._draftTemperature.has(entityId)) {
                  this._scheduleDraftReset();
                }
              }
            }
          }
        }
      }
      _queueRangeCommit(pair, options = {}) {
        const state = this._getState();
        if (!state || isUnavailableState(state) || !this._isDualSetpointRange(state)) {
          return null;
        }
        const normalized = this._normalizeLowHighPair(pair.low, pair.high, state);
        if (!normalized) {
          return null;
        }
        const entityId = this._config?.entity;
        if (!entityId) {
          return null;
        }
        if (this._temperatureCommitDebounceTimer) {
          this._clearTimer(this._temperatureCommitDebounceTimer);
          this._temperatureCommitDebounceTimer = 0;
        }
        this._draftTempRange.set(entityId, normalized);
        this._rangeCommitQueuedValue = normalized;
        this._rangeCommitRetryCount = 0;
        if (options.render !== false) {
          this._render();
        }
        if (options.immediate === true) {
          void this._flushQueuedRangeCommit();
          return normalized;
        }
        if (this._rangeCommitDebounceTimer) {
          this._clearTimer(this._rangeCommitDebounceTimer);
        }
        this._rangeCommitDebounceTimer = this._setTimer(() => {
          this._rangeCommitDebounceTimer = 0;
          void this._flushQueuedRangeCommit();
        }, STEP_BUTTON_COMMIT_DEBOUNCE);
        this._scheduleDraftReset();
        return normalized;
      }
      async _flushQueuedRangeCommit() {
        const entityId = this._config?.entity;
        if (!entityId) {
          return;
        }
        const generation = this._generation, hass = this._hass;
        if (!this._isCurrent(generation)) return;
        const state = this._getState();
        if (!state || isUnavailableState(state) || !this._isDualSetpointRange(state)) {
          return;
        }
        if (this._rangeCommitDebounceTimer) {
          this._clearTimer(this._rangeCommitDebounceTimer);
          this._rangeCommitDebounceTimer = 0;
        }
        if (this._rangeCommitInFlight) {
          return;
        }
        const pending = this._rangeCommitQueuedValue ?? this._draftTempRange.get(entityId);
        if (!pending || !climateFinite(pending.low) || !climateFinite(pending.high)) {
          return;
        }
        this._rangeCommitQueuedValue = null;
        this._rangeCommitInFlight = true;
        let serviceFailed = false;
        try {
          await Promise.resolve(this._setClimateService("set_temperature", {
            target_temp_low: pending.low,
            target_temp_high: pending.high
          }, hass, entityId));
          if (!this._isCurrent(generation)) {
            return;
          }
        } catch (_error) {
          if (!this._isCurrent(generation)) return;
          serviceFailed = true;
          this._rangeCommitQueuedValue = pending;
        } finally {
          if (this._isCurrent(generation)) {
            this._rangeCommitInFlight = false;
            if (serviceFailed) {
              this._scheduleDraftReset();
            } else {
              const queued = this._rangeCommitQueuedValue;
              if (queued && climateFinite(queued.low) && climateFinite(queued.high) && (Math.abs(queued.low - pending.low) > 1e-3 || Math.abs(queued.high - pending.high) > 1e-3)) {
                void this._flushQueuedRangeCommit();
              } else {
                if (queued && climateFinite(queued.low) && climateFinite(queued.high) && Math.abs(queued.low - pending.low) <= 1e-3 && Math.abs(queued.high - pending.high) <= 1e-3) {
                  this._rangeCommitQueuedValue = null;
                }
                if (this._draftTempRange.has(entityId)) {
                  this._scheduleDraftReset();
                }
              }
            }
          }
        }
      }
      _commitTemperature(value, options = {}) {
        const normalized = this._queueTemperatureCommit(value, {
          immediate: options.immediate !== false,
          ...options.render === void 0 ? {} : { render: options.render }
        });
        if (!climateFinite(normalized)) {
          return null;
        }
        this._scheduleDraftReset();
        return normalized;
      }
      async _createSetpointFromCurrentBy(delta) {
        const entityId = this._config.entity;
        const generation = this._generation, hass = this._hass;
        if (!this._isCurrent(generation)) return;
        const state = this._getState();
        if (!state || !this._supportsNullSetpointCreation(state)) {
          return false;
        }
        const baseline = this._getCurrentTemperature(state);
        if (!climateFinite(baseline)) {
          return false;
        }
        const step = this._getTemperatureStep(state);
        const next = this._normalizeTemperatureValue(Number(baseline) + Number(delta) * step, state);
        if (!climateFinite(next)) {
          return false;
        }
        this._triggerHaptic("selection");
        const wakeMode = this._getSetpointWakeHvacMode(state);
        try {
          if (wakeMode) {
            await Promise.resolve(this._setClimateService("set_hvac_mode", {
              hvac_mode: wakeMode
            }, hass, entityId));
          } else if (typeof console !== "undefined" && typeof console.debug === "function") {
            console.debug("Nodalia Climate Card: creating setpoint without HVAC wake mode.");
          }
          if (!this._isCurrent(generation)) return false;
          await Promise.resolve(this._setClimateService("set_temperature", {
            temperature: next,
            ...wakeMode ? { hvac_mode: wakeMode } : {}
          }, hass, entityId));
        } catch (error) {
          if (!this._isCurrent(generation)) return;
          if (typeof console !== "undefined" && typeof console.debug === "function") {
            console.debug("Nodalia Climate Card: failed to create setpoint from current temperature.", error);
          }
        }
        return true;
      }
      _scheduleDraftReset() {
        if (this._draftResetTimer) {
          this._clearTimer(this._draftResetTimer);
        }
        this._draftResetTimer = this._setTimer(() => {
          this._draftResetTimer = 0;
          const entityId = this._config?.entity;
          const state = this._getState();
          if (!entityId || !state) {
            return;
          }
          if (this._isDualSetpointRange(state)) {
            if (!this._draftTempRange.has(entityId)) {
              return;
            }
            if (this._rangeCommitDebounceTimer || this._rangeCommitInFlight) {
              this._scheduleDraftReset();
              return;
            }
            const step = this._getTemperatureStep(state);
            const tol = Math.max(0.05, Math.min(step / 2, 0.25));
            const draft = this._draftTempRange.get(entityId);
            const al = parseFiniteClimateNumber(state.attributes?.target_temp_low);
            const ah = parseFiniteClimateNumber(state.attributes?.target_temp_high);
            if (climateFinite(al) && climateFinite(ah) && draft && climateFinite(draft.low) && climateFinite(draft.high) && Math.abs(al - draft.low) <= tol && Math.abs(ah - draft.high) <= tol) {
              this._clearTemperatureDraft(entityId);
              this._render();
              return;
            }
            if (this._rangeCommitRetryCount < DRAFT_CONFIRMATION_RETRY_LIMIT && draft) {
              this._rangeCommitRetryCount += 1;
              this._rangeCommitQueuedValue = draft;
              void this._flushQueuedRangeCommit();
              return;
            }
            this._clearTemperatureDraft(entityId);
            this._render();
            return;
          }
          if (!this._draftTemperature.has(entityId)) {
            return;
          }
          if (this._temperatureCommitDebounceTimer || this._temperatureCommitInFlight) {
            this._scheduleDraftReset();
            return;
          }
          const actualTemperature = parseFiniteClimateNumber(state.attributes?.temperature);
          const draftTemperature = Number(this._draftTemperature.get(entityId));
          const tolerance = this._getTemperatureSyncTolerance(state);
          if (climateFinite(actualTemperature) && Math.abs(actualTemperature - draftTemperature) <= tolerance) {
            this._clearTemperatureDraft(entityId);
            this._render();
            return;
          }
          if (this._temperatureCommitRetryCount < DRAFT_CONFIRMATION_RETRY_LIMIT && climateFinite(draftTemperature)) {
            this._temperatureCommitRetryCount += 1;
            this._temperatureCommitQueuedValue = draftTemperature;
            void this._flushQueuedTemperatureCommit();
            return;
          }
          this._clearTemperatureDraft(entityId);
          this._render();
        }, DRAFT_CONFIRMATION_TIMEOUT);
      }
      _changeTemperatureBy(delta) {
        const state = this._getState();
        if (!state) {
          return;
        }
        if (this._supportsNullSetpointCreation(state)) {
          void this._createSetpointFromCurrentBy(delta);
          return;
        }
        const step = this._getTemperatureStep(state);
        if (this._isDualSetpointRange(state)) {
          if (!this._supportsTargetTemperature(state)) {
            return;
          }
          const { low, high } = this._getEffectiveTargetLowHigh(state);
          if (!climateFinite(low) || !climateFinite(high)) {
            return;
          }
          const range = this._getTemperatureRange(state);
          const deltaTemp = Number(delta) * step;
          const sel = this._selectedRangeThumb;
          let pair;
          if (sel === "low") {
            const newLowRaw = low + deltaTemp;
            const newLow = this._clampRangeLowCandidate(newLowRaw, high, state);
            if (newLow === null) {
              return;
            }
            pair = this._normalizeLowHighPair(newLow, high, state);
          } else if (sel === "high") {
            const newHighRaw = high + deltaTemp;
            const newHigh = this._clampRangeHighCandidate(newHighRaw, low, state);
            if (newHigh === null) {
              return;
            }
            pair = this._normalizeLowHighPair(low, newHigh, state);
          } else {
            let newLow = low + deltaTemp;
            let newHigh = high + deltaTemp;
            if (newLow < range.min) {
              const d = range.min - newLow;
              newLow = range.min;
              newHigh = newHigh + d;
            } else if (newHigh > range.max) {
              const d = newHigh - range.max;
              newHigh = range.max;
              newLow = newLow - d;
            }
            pair = this._normalizeLowHighPair(newLow, newHigh, state);
          }
          if (!pair) {
            return;
          }
          this._triggerHaptic("selection");
          this._queueRangeCommit(pair, {
            immediate: false,
            render: true
          });
          return;
        }
        if (!this._supportsTargetTemperature(state)) {
          return;
        }
        const current = parseFiniteClimateNumber(this._getTargetTemperature(state));
        if (!climateFinite(current)) {
          return;
        }
        const next = this._normalizeTemperatureValue(current + Number(delta) * step, state);
        this._triggerHaptic("selection");
        this._queueTemperatureCommit(next, {
          immediate: false,
          render: true
        });
      }
      _triggerHaptic(styleOverride = null) {
        const haptics = this._config?.haptics || {};
        if (haptics.enabled !== true) {
          return;
        }
        const style = String(styleOverride || haptics.style || "medium");
        fireEvent(this, "haptic", style, {
          bubbles: true,
          cancelable: false,
          composed: true
        });
        if (haptics.fallback_vibrate === true && typeof navigator?.vibrate === "function") {
          const pattern = climateRecord(HAPTIC_PATTERNS)[style];
          navigator.vibrate(typeof pattern === "number" ? pattern : Array.isArray(pattern) ? pattern.filter((value) => typeof value === "number") : HAPTIC_PATTERNS.selection);
        }
      }
      _getAnimationSettings() {
        const configuredAnimations = this._config?.animations || DEFAULT_CONFIG.animations;
        return {
          enabled: configuredAnimations.enabled !== false,
          dialDuration: clamp(
            Number(configuredAnimations.dial_duration) || DEFAULT_CONFIG.animations.dial_duration,
            80,
            2e3
          ),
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
          this._setTimer(done, animations.buttonBounceDuration + 40);
        }
      }
      _scheduleEntranceAnimationReset(delay) {
        if (this._entranceAnimationResetTimer) return;
        const safeDelay = clamp(Math.round(Number(delay) || 0), 0, 3e3);
        if (!safeDelay || typeof window === "undefined") {
          this._animateContentOnNextRender = false;
          return;
        }
        this._entranceAnimationResetTimer = this._setTimer(() => {
          this._entranceAnimationResetTimer = 0;
          if (!this.isConnected) {
            return;
          }
          this._animateContentOnNextRender = false;
        }, safeDelay);
      }
      _setDialDraggingState(isDragging, dial = this._activeDialDrag?.dial || null) {
        if (!(dial instanceof HTMLElement)) {
          return;
        }
        dial.classList.toggle("is-dragging", Boolean(isDragging));
      }
      _setDragWindowListeners(enabled) {
        if (typeof window === "undefined") {
          return;
        }
        const shouldAttach = Boolean(enabled);
        if (shouldAttach === this._dragWindowListenersAttached) {
          return;
        }
        this._dragWindowListenersAttached = shouldAttach;
        if (shouldAttach) {
          window.addEventListener("pointermove", this._onWindowPointerMove);
          window.addEventListener("pointerup", this._onWindowPointerUp);
          window.addEventListener("pointercancel", this._onCancelGesture);
          window.addEventListener("mousemove", this._onWindowMouseMove);
          window.addEventListener("mouseup", this._onWindowMouseUp);
          if (!(typeof window !== "undefined" && typeof window.PointerEvent === "function")) {
            window.addEventListener("touchstart", this._onWindowTouchStartCapture, { passive: true, capture: true });
            window.addEventListener("touchmove", this._onWindowTouchMove, { passive: false });
            window.addEventListener("touchend", this._onWindowTouchEnd, { passive: false });
            window.addEventListener("touchcancel", this._onCancelGesture, { passive: false });
          }
          return;
        }
        window.removeEventListener("pointermove", this._onWindowPointerMove);
        window.removeEventListener("pointerup", this._onWindowPointerUp);
        window.removeEventListener("pointercancel", this._onCancelGesture);
        window.removeEventListener("mousemove", this._onWindowMouseMove);
        window.removeEventListener("mouseup", this._onWindowMouseUp);
        if (!(typeof window !== "undefined" && typeof window.PointerEvent === "function")) {
          window.removeEventListener("touchstart", this._onWindowTouchStartCapture, true);
          window.removeEventListener("touchmove", this._onWindowTouchMove);
          window.removeEventListener("touchend", this._onWindowTouchEnd);
          window.removeEventListener("touchcancel", this._onCancelGesture);
        }
      }
      _updateDialRangePreview(low, high) {
        const dial = this.shadowRoot?.querySelector(".climate-card__dial");
        const state = this._getState();
        if (!(dial instanceof HTMLElement) || !state || !this._isDualSetpointRange(state)) {
          return;
        }
        if (!climateFinite(low) || !climateFinite(high)) {
          return;
        }
        const temperatureRange = this._getTemperatureRange(state);
        const temperatureStep = this._getTemperatureStep(state);
        const tempSpan = Math.max(temperatureRange.max - temperatureRange.min, temperatureStep);
        const ratioL = clamp((low - temperatureRange.min) / tempSpan, 0, 1);
        const ratioH = clamp((high - temperatureRange.min) / tempSpan, 0, 1);
        const heatLen = Number((ratioL * DIAL_VISIBLE_LENGTH).toFixed(3));
        const coolLen = Number(((1 - ratioH) * DIAL_VISIBLE_LENGTH).toFixed(3));
        const coolOff = Number((-ratioH * DIAL_VISIBLE_LENGTH).toFixed(3));
        const posH = getDialMarkerPosition(DIAL_START_ANGLE + ratioH * DIAL_SWEEP);
        const posL = getDialMarkerPosition(DIAL_START_ANGLE + ratioL * DIAL_SWEEP);
        dial.style.setProperty("--climate-heat-progress", String(heatLen));
        dial.style.setProperty("--climate-cool-progress", String(coolLen));
        dial.style.setProperty("--climate-cool-dashoffset", `${coolOff}px`);
        dial.style.setProperty("--climate-thumb-heat-left", `${posL.left}%`);
        dial.style.setProperty("--climate-thumb-heat-top", `${posL.top}%`);
        dial.style.setProperty("--climate-thumb-cool-left", `${posH.left}%`);
        dial.style.setProperty("--climate-thumb-cool-top", `${posH.top}%`);
      }
      _updateDialPreview(value) {
        const state = this._getState();
        if (!state || !this._supportsTargetTemperature(state) || this._isDualSetpointRange(state)) {
          return;
        }
        const dial = this.shadowRoot?.querySelector(".climate-card__dial");
        const targetValue = this.shadowRoot?.querySelector('[data-climate-readout="target"]');
        if (!state || !(dial instanceof HTMLElement)) {
          return;
        }
        const range = this._getTemperatureRange(state);
        const step = this._getTemperatureStep(state);
        const nextValue = clamp(Number(value), range.min, range.max);
        const ratio = (nextValue - range.min) / Math.max(range.max - range.min, step);
        const angle = DIAL_START_ANGLE + ratio * DIAL_SWEEP;
        const progressLength = Number((DIAL_VISIBLE_LENGTH * clamp(ratio, 0, 1)).toFixed(3));
        const thumbPosition = getDialMarkerPosition(angle);
        dial.style.setProperty("--climate-angle", `${angle}deg`);
        dial.style.setProperty("--climate-progress-length", `${progressLength}`);
        dial.style.setProperty("--climate-thumb-left", `${thumbPosition.left}%`);
        dial.style.setProperty("--climate-thumb-top", `${thumbPosition.top}%`);
        dial.setAttribute("aria-valuenow", String(Number(nextValue)));
        if (targetValue instanceof HTMLElement) {
          targetValue.textContent = formatTemperature(nextValue, step, false, this._hass);
        }
      }
      _hapticOnDialStep(steppedValue, { commit = false } = {}) {
        if (this._config?.haptics?.scrolls?.temperature_dial === false) {
          return;
        }
        const next = Number(steppedValue);
        if (!climateFinite(next)) {
          return;
        }
        const drag = this._activeDialDrag;
        if (drag) {
          if (drag.lastHapticValue === next) {
            return;
          }
          drag.lastHapticValue = next;
          this._triggerHaptic("selection");
          return;
        }
        if (commit) {
          this._triggerHaptic("selection");
          return;
        }
      }
      _applyDialValue(value, options = {}) {
        const state = this._getState();
        if (!state || !this._supportsTargetTemperature(state) || this._isDualSetpointRange(state)) {
          return;
        }
        const range = this._getTemperatureRange(state);
        const step = this._getTemperatureStep(state);
        const nextValue = clamp(Number(value), range.min, range.max);
        const rounded = range.min + Math.round((nextValue - range.min) / step) * step;
        const stepped = Number(rounded.toFixed(Math.max(1, getStepPrecision(step))));
        this._draftTemperature.set(this._config.entity, stepped);
        this._updateDialPreview(rounded);
        this._hapticOnDialStep(stepped, { commit: options.commit === true });
        if (options.commit === true) {
          this._commitTemperature(rounded);
        }
      }
      _startDialDrag(dial, clientX, clientY, event = null, pointerId = null) {
        if (!(dial instanceof HTMLElement)) {
          return;
        }
        const seedState = this._getState();
        const seedStep = seedState ? this._getTemperatureStep(seedState) : 1;
        const seedDraft = seedState ? this._draftTemperature.get(this._config.entity) : null;
        const seedValue = seedDraft !== null && seedDraft !== void 0 && climateFinite(Number(seedDraft)) ? Number(seedDraft) : Number(dial.getAttribute("aria-valuenow"));
        this._activeDialDrag = {
          originalTemperature: this._draftTemperature.get(this._config.entity),
          originalRange: this._draftTempRange.get(this._config.entity),
          capture: event?.target instanceof Element ? event.target : null,
          kind: "single",
          dial,
          geometry: dial.getBoundingClientRect(),
          pointerId,
          lastValue: null,
          lastHapticValue: climateFinite(seedValue) ? Number(seedValue.toFixed(Math.max(1, getStepPrecision(seedStep)))) : null
        };
        this._setDragWindowListeners(true);
        this._setDialDraggingState(true, dial);
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        const state = this._getState();
        if (!state) {
          this._setDialDraggingState(false, dial);
          this._activeDialDrag = null;
          this._setDragWindowListeners(false);
          return;
        }
        if (!this._supportsTargetTemperature(state) || this._isDualSetpointRange(state)) {
          this._setDialDraggingState(false, dial);
          this._activeDialDrag = null;
          this._setDragWindowListeners(false);
          return;
        }
        const nextValue = getDialValueFromPoint(
          dial,
          clientX,
          clientY,
          this._getTemperatureRange(state),
          this._getTemperatureStep(state),
          null,
          this._activeDialDrag.geometry
        );
        this._activeDialDrag.lastValue = nextValue;
        if (event?.target instanceof Element && pointerId !== null) try {
          event.target.setPointerCapture(pointerId);
        } catch {
        }
        this._applyDialValue(nextValue, { commit: false });
      }
      _moveDialDrag(clientX, clientY, event = null) {
        const drag = this._activeDialDrag;
        const state = this._getState();
        if (!drag || !state) {
          return;
        }
        if (drag.kind === "range") {
          this._moveRangeDialDrag(clientX, clientY, event);
          return;
        }
        if (event) {
          event.preventDefault();
        }
        const nextValue = getDialValueFromPoint(
          drag.dial,
          clientX,
          clientY,
          this._getTemperatureRange(state),
          this._getTemperatureStep(state),
          drag.lastValue,
          drag.geometry
        );
        drag.lastValue = nextValue;
        this._applyDialValue(nextValue, { commit: false });
      }
      _queueDialDragMove(clientX, clientY, event = null) {
        this._pendingDialDragPoint = { clientX, clientY, event };
        if (this._dialDragFrame) {
          return;
        }
        this._dialDragFrame = this._requestFrame(() => {
          this._dialDragFrame = 0;
          const pending = this._pendingDialDragPoint;
          this._pendingDialDragPoint = null;
          if (!pending) {
            return;
          }
          this._moveDialDrag(pending.clientX, pending.clientY, pending.event);
        });
      }
      _commitDialDrag(clientX, clientY, event = null, pointerId = null) {
        const drag = this._activeDialDrag;
        const state = this._getState();
        if (!drag || !state) {
          return;
        }
        if (drag.kind === "range") {
          this._commitRangeDialDrag(clientX, clientY, event, pointerId);
          return;
        }
        if (event) {
          event.preventDefault();
        }
        if (this._dialDragFrame) {
          this._cancelFrame(this._dialDragFrame);
          this._dialDragFrame = 0;
        }
        this._pendingDialDragPoint = null;
        const nextValue = getDialValueFromPoint(
          drag.dial,
          clientX,
          clientY,
          this._getTemperatureRange(state),
          this._getTemperatureStep(state),
          drag.lastValue,
          drag.geometry
        );
        drag.lastValue = nextValue;
        this._applyDialValue(nextValue, { commit: true });
        this._setDialDraggingState(false, drag.dial);
        this._activeDialDrag = null;
        this._releasePointer(drag.capture, drag.pointerId);
        this._setDragWindowListeners(false);
        if (this._pendingRenderAfterDrag) {
          this._pendingRenderAfterDrag = false;
          this._render();
        }
      }
      _startRangeDialDrag(dial, handle, clientX, clientY, event = null, pointerId = null) {
        if (!(dial instanceof HTMLElement) || handle !== "low" && handle !== "high") {
          return;
        }
        const state = this._getState();
        if (!state || isUnavailableState(state) || !this._isDualSetpointRange(state)) {
          return;
        }
        const pairSeed = this._getEffectiveTargetLowHigh(state);
        this._activeDialDrag = {
          originalTemperature: this._draftTemperature.get(this._config.entity),
          originalRange: this._draftTempRange.get(this._config.entity),
          capture: event?.target instanceof Element ? event.target : null,
          kind: "range",
          handle,
          dial,
          geometry: dial.getBoundingClientRect(),
          pointerId,
          lastLow: Number.NaN,
          lastHigh: Number.NaN,
          startClientX: clientX,
          startClientY: clientY,
          rangeThumbDragStarted: false,
          lastHapticValue: (handle === "low" ? pairSeed.low : pairSeed.high) ?? null
        };
        this._setDragWindowListeners(true);
        this._setDialDraggingState(true, dial);
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        const pair = this._getEffectiveTargetLowHigh(state);
        if (!climateFinite(pair.low) || !climateFinite(pair.high)) {
          this._setDialDraggingState(false, dial);
          this._activeDialDrag = null;
          this._setDragWindowListeners(false);
          return;
        }
        const drag = this._activeDialDrag;
        if (!drag || drag.kind !== "range") return;
        drag.lastLow = pair.low;
        drag.lastHigh = pair.high;
        drag.lastHapticValue = handle === "low" ? pair.low : pair.high;
        const entityId = this._config.entity;
        if (entityId) {
          this._draftTempRange.set(entityId, { low: pair.low, high: pair.high });
        }
        this._updateDialRangePreview(pair.low, pair.high);
        if (event?.target instanceof Element && pointerId != null && typeof event.target.setPointerCapture === "function") {
          try {
            event.target.setPointerCapture(pointerId);
          } catch (_e) {
          }
        }
      }
      _moveRangeDialDrag(clientX, clientY, event = null) {
        const drag = this._activeDialDrag;
        const state = this._getState();
        if (!drag || drag.kind !== "range" || !state) {
          return;
        }
        if (event) {
          event.preventDefault();
        }
        const dx = clientX - drag.startClientX;
        const dy = clientY - drag.startClientY;
        if (!drag.rangeThumbDragStarted) {
          if (Math.hypot(dx, dy) < RANGE_THUMB_DRAG_THRESHOLD_PX) {
            return;
          }
          drag.rangeThumbDragStarted = true;
          this._selectedRangeThumb = drag.handle;
        }
        const range = this._getTemperatureRange(state);
        const step = this._getTemperatureStep(state);
        const fallback = drag.handle === "low" ? drag.lastLow : drag.lastHigh;
        const raw = getDialValueFromPoint(drag.dial, clientX, clientY, range, step, fallback, drag.geometry);
        let low = drag.lastLow;
        let high = drag.lastHigh;
        if (drag.handle === "low") {
          const v = this._clampRangeLowCandidate(raw, high, state);
          if (v !== null) {
            low = v;
          }
        } else {
          const v = this._clampRangeHighCandidate(raw, low, state);
          if (v !== null) {
            high = v;
          }
        }
        drag.lastLow = low;
        drag.lastHigh = high;
        this._hapticOnDialStep(drag.handle === "low" ? low : high, { commit: false });
        const entityId = this._config.entity;
        if (entityId) {
          this._draftTempRange.set(entityId, { low, high });
        }
        this._updateDialRangePreview(low, high);
      }
      _commitRangeDialDrag(clientX, clientY, event = null, _pointerId = null) {
        const drag = this._activeDialDrag;
        const state = this._getState();
        if (!drag || drag.kind !== "range" || !state) {
          return;
        }
        if (event) {
          event.preventDefault();
        }
        if (this._dialDragFrame) {
          this._cancelFrame(this._dialDragFrame);
          this._dialDragFrame = 0;
        }
        this._pendingDialDragPoint = null;
        if (!drag.rangeThumbDragStarted) {
          const h = drag.handle;
          this._selectedRangeThumb = this._selectedRangeThumb === h ? null : h;
          this._setDialDraggingState(false, drag.dial);
          this._activeDialDrag = null;
          this._setDragWindowListeners(false);
          const entityId = this._config.entity;
          const pairEff = this._getEffectiveTargetLowHigh(state);
          if (entityId && climateFinite(pairEff.low) && climateFinite(pairEff.high)) {
            this._draftTempRange.set(entityId, { low: pairEff.low, high: pairEff.high });
          }
          if (climateFinite(pairEff.low) && climateFinite(pairEff.high)) {
            this._updateDialRangePreview(pairEff.low, pairEff.high);
          }
          if (this._pendingRenderAfterDrag) {
            this._pendingRenderAfterDrag = false;
          }
          this._render();
          return;
        }
        const range = this._getTemperatureRange(state);
        const step = this._getTemperatureStep(state);
        const fallback = drag.handle === "low" ? drag.lastLow : drag.lastHigh;
        const raw = getDialValueFromPoint(drag.dial, clientX, clientY, range, step, fallback, drag.geometry);
        let low = drag.lastLow;
        let high = drag.lastHigh;
        if (drag.handle === "low") {
          const v = this._clampRangeLowCandidate(raw, high, state);
          if (v !== null) {
            low = v;
          }
        } else {
          const v = this._clampRangeHighCandidate(raw, low, state);
          if (v !== null) {
            high = v;
          }
        }
        const normalized = this._normalizeLowHighPair(low, high, state);
        if (normalized) {
          const commitStep = drag.handle === "low" ? normalized.low : normalized.high;
          this._hapticOnDialStep(commitStep, { commit: true });
        }
        this._setDialDraggingState(false, drag.dial);
        this._activeDialDrag = null;
        this._releasePointer(drag.capture, drag.pointerId);
        this._setDragWindowListeners(false);
        this._selectedRangeThumb = drag.handle;
        if (normalized) {
          this._queueRangeCommit(normalized, { immediate: true, render: true });
        }
        if (this._pendingRenderAfterDrag) {
          this._pendingRenderAfterDrag = false;
          this._render();
        }
      }
      _onShadowPointerDown(event) {
        if (!(event instanceof PointerEvent)) return;
        const path = event.composedPath();
        if (this._handleScheduleComposerPointerDown(event, path)) {
          return;
        }
        const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset?.climateAction));
        if (actionButton instanceof HTMLElement) {
          return;
        }
        const stateEarly = this._getState();
        if (!this._activeDialDrag && stateEarly && this._isDualSetpointRange(stateEarly) && this._selectedRangeThumb) {
          const onRangeThumb = path.some(
            (n) => n instanceof HTMLElement && (n.dataset?.climateControl === "dial-range-low" || n.dataset?.climateControl === "dial-range-high")
          );
          if (!onRangeThumb) {
            const dialDual = path.find(
              (n) => n instanceof HTMLElement && n.classList?.contains("climate-card__dial") && n.classList?.contains("climate-card__dial--dual-range")
            );
            if (dialDual) {
              this._selectedRangeThumb = null;
              this._render();
            }
          }
        }
        const rangeLow = path.find((node) => node instanceof HTMLElement && node.dataset?.climateControl === "dial-range-low");
        const rangeHigh = path.find((node) => node instanceof HTMLElement && node.dataset?.climateControl === "dial-range-high");
        if ((rangeLow || rangeHigh) && this._isDualSetpointRange(this._getState())) {
          const dial2 = path.find((node) => node instanceof HTMLElement && node.classList?.contains("climate-card__dial"));
          if (!this._activeDialDrag && dial2 && (typeof event.button !== "number" || event.button === 0)) {
            this._startRangeDialDrag(
              dial2,
              rangeLow ? "low" : "high",
              event.clientX,
              event.clientY,
              event,
              climatePointerId(event)
            );
          }
          return;
        }
        const dialHandle = path.find(
          (node) => (node instanceof HTMLElement || node instanceof SVGElement) && node.dataset?.climateControl === "dial-hit"
        );
        const dial = dialHandle ? path.find((node) => node instanceof HTMLElement && node.classList?.contains("climate-card__dial")) : null;
        if (this._activeDialDrag || !dial || typeof event.button === "number" && event.button !== 0) {
          return;
        }
        this._startDialDrag(dial, event.clientX, event.clientY, event, climatePointerId(event));
      }
      _onShadowMouseDown(event) {
        if (!(event instanceof MouseEvent)) return;
        const path = event.composedPath();
        const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset?.climateAction));
        if (actionButton instanceof HTMLElement) {
          return;
        }
        const stateEarly = this._getState();
        if (!this._activeDialDrag && stateEarly && this._isDualSetpointRange(stateEarly) && this._selectedRangeThumb) {
          const onRangeThumb = path.some(
            (n) => n instanceof HTMLElement && (n.dataset?.climateControl === "dial-range-low" || n.dataset?.climateControl === "dial-range-high")
          );
          if (!onRangeThumb) {
            const dialDual = path.find(
              (n) => n instanceof HTMLElement && n.classList?.contains("climate-card__dial") && n.classList?.contains("climate-card__dial--dual-range")
            );
            if (dialDual) {
              this._selectedRangeThumb = null;
              this._render();
            }
          }
        }
        const rangeLow = path.find((node) => node instanceof HTMLElement && node.dataset?.climateControl === "dial-range-low");
        const rangeHigh = path.find((node) => node instanceof HTMLElement && node.dataset?.climateControl === "dial-range-high");
        if ((rangeLow || rangeHigh) && this._isDualSetpointRange(this._getState())) {
          const dial2 = path.find((node) => node instanceof HTMLElement && node.classList?.contains("climate-card__dial"));
          if (!this._activeDialDrag && dial2 && event.button === 0) {
            this._startRangeDialDrag(dial2, rangeLow ? "low" : "high", event.clientX, event.clientY, event, null);
          }
          return;
        }
        const dialHandle = path.find(
          (node) => (node instanceof HTMLElement || node instanceof SVGElement) && node.dataset?.climateControl === "dial-hit"
        );
        const dial = dialHandle ? path.find((node) => node instanceof HTMLElement && node.classList?.contains("climate-card__dial")) : null;
        if (this._activeDialDrag || !dial || event.button !== 0) {
          return;
        }
        this._startDialDrag(dial, event.clientX, event.clientY, event);
      }
      _onShadowTouchStart(event) {
        if (!(event instanceof TouchEvent)) return;
        const path = event.composedPath();
        const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset?.climateAction));
        if (actionButton instanceof HTMLElement) {
          return;
        }
        const stateEarly = this._getState();
        if (!this._activeDialDrag && stateEarly && this._isDualSetpointRange(stateEarly) && this._selectedRangeThumb) {
          const onRangeThumb = path.some(
            (n) => n instanceof HTMLElement && (n.dataset?.climateControl === "dial-range-low" || n.dataset?.climateControl === "dial-range-high")
          );
          if (!onRangeThumb) {
            const dialDual = path.find(
              (n) => n instanceof HTMLElement && n.classList?.contains("climate-card__dial") && n.classList?.contains("climate-card__dial--dual-range")
            );
            if (dialDual) {
              this._selectedRangeThumb = null;
              this._render();
            }
          }
        }
        const rangeLow = path.find((node) => node instanceof HTMLElement && node.dataset?.climateControl === "dial-range-low");
        const rangeHigh = path.find((node) => node instanceof HTMLElement && node.dataset?.climateControl === "dial-range-high");
        if ((rangeLow || rangeHigh) && this._isDualSetpointRange(this._getState()) && event.touches?.length) {
          const dial2 = path.find((node) => node instanceof HTMLElement && node.classList?.contains("climate-card__dial"));
          if (!this._activeDialDrag && dial2) {
            const t = event.touches[0];
            if (!t) return;
            this._startRangeDialDrag(dial2, rangeLow ? "low" : "high", t.clientX, t.clientY, event, null);
          }
          return;
        }
        const dialHandle = path.find(
          (node) => (node instanceof HTMLElement || node instanceof SVGElement) && node.dataset?.climateControl === "dial-hit"
        );
        const dial = dialHandle ? path.find((node) => node instanceof HTMLElement && node.classList?.contains("climate-card__dial")) : null;
        if (this._activeDialDrag || !dial || !event.touches?.length) {
          return;
        }
        const touch = event.touches[0];
        if (touch) this._startDialDrag(dial, touch.clientX, touch.clientY, event);
      }
      _onWindowPointerMove(event) {
        if (!(event instanceof PointerEvent)) return;
        const drag = this._activeDialDrag;
        if (!drag) {
          return;
        }
        if (drag.pointerId != null && climatePointerId(event) != null && drag.pointerId !== climatePointerId(event)) {
          return;
        }
        this._queueDialDragMove(event.clientX, event.clientY, event);
      }
      _onWindowPointerUp(event) {
        if (!(event instanceof PointerEvent)) return;
        const drag = this._activeDialDrag;
        if (!drag) {
          return;
        }
        if (drag.pointerId != null && climatePointerId(event) != null && drag.pointerId !== climatePointerId(event)) {
          return;
        }
        this._commitDialDrag(event.clientX, event.clientY, event, climatePointerId(event));
      }
      _onWindowMouseMove(event) {
        if (!(event instanceof MouseEvent)) return;
        if (!this._activeDialDrag || typeof event.buttons === "number" && (event.buttons & 1) === 0) {
          return;
        }
        this._queueDialDragMove(event.clientX, event.clientY, event);
      }
      _onWindowMouseUp(event) {
        if (!(event instanceof MouseEvent)) return;
        if (!this._activeDialDrag) {
          return;
        }
        this._commitDialDrag(event.clientX, event.clientY, event);
      }
      _onWindowTouchMove(event) {
        if (!(event instanceof TouchEvent)) return;
        if (!this._activeDialDrag || !event.touches?.length) {
          return;
        }
        const touch = event.touches[0];
        if (touch) this._queueDialDragMove(touch.clientX, touch.clientY, event);
      }
      _onWindowTouchStartCapture(event) {
        if (!(event instanceof TouchEvent)) return;
        const drag = this._activeDialDrag;
        if (!drag) {
          return;
        }
        const path = typeof event.composedPath === "function" ? event.composedPath() : [];
        if (path.includes(drag.dial)) {
          return;
        }
        this._cancelGestures();
      }
      _onWindowTouchEnd(event) {
        if (!(event instanceof TouchEvent)) return;
        if (!this._activeDialDrag) {
          return;
        }
        const touch = event.changedTouches?.[0];
        if (!touch) {
          this._setDialDraggingState(false, this._activeDialDrag.dial);
          this._activeDialDrag = null;
          this._setDragWindowListeners(false);
          if (this._pendingRenderAfterDrag) {
            this._pendingRenderAfterDrag = false;
            this._render();
          }
          return;
        }
        this._commitDialDrag(touch.clientX, touch.clientY, event);
      }
      _performClimateCardAction(actionKind) {
        const key = actionKind === "hold" ? "hold_action" : actionKind === "double_tap" ? "double_tap_action" : "tap_action";
        const action = String(this._config?.[key] || "more-info");
        if (action === "none") {
          return;
        }
        this._triggerHaptic();
        if (action === "more-info") {
          fireEvent(this, "hass-more-info", {
            entityId: this._config.entity
          });
        }
      }
      _performTapAction() {
        this._performClimateCardAction("tap");
      }
      _performHoldAction() {
        this._performClimateCardAction("hold");
      }
      _performDoubleTapAction() {
        this._performClimateCardAction("double_tap");
      }
      _triggerPressAnimation(element, className = "is-pressing") {
        if (!(element instanceof HTMLElement)) {
          return;
        }
        const animations = this._config?.animations || DEFAULT_CONFIG.animations;
        if (animations.enabled === false) {
          return;
        }
        const duration = clamp(
          Number(animations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration,
          120,
          1200
        );
        element.classList.remove(className);
        element.getBoundingClientRect();
        element.classList.add(className);
        const schedule = window.NodaliaUtils?.scheduleDeferTimer;
        const generation = this._generation;
        const done = () => {
          if (!this._isCurrent(generation) || !element.isConnected) {
            return;
          }
          element.classList.remove(className);
        };
        if (typeof schedule === "function") {
          schedule(this, done, duration + 40);
        } else {
          this._setTimer(done, duration + 40);
        }
      }
      _onShadowClick(event) {
        const path = event.composedPath();
        const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset?.climateAction));
        if (actionButton instanceof HTMLElement) {
          event.preventDefault();
          event.stopPropagation();
          const climateAction = actionButton.dataset.climateAction;
          if (climateAction === "schedule-open" || climateAction === "schedule-close") {
            event.preventDefault();
            event.stopPropagation();
            if (climateAction === "schedule-open") {
              this._triggerHaptic("selection");
              if (event instanceof UIEvent && event.detail === 0) {
                this._triggerButtonBounce(actionButton);
              }
              this._openScheduleComposer();
            } else {
              this._closeScheduleComposer();
            }
            return;
          }
          if (climateAction === "schedule-save") {
            this._triggerHaptic("selection");
            void this._submitScheduleComposer();
            return;
          }
          if (climateAction === "schedule-add") {
            this._triggerHaptic("selection");
            this._addScheduleComposerSlot(actionButton.dataset.scheduleDay || "mon");
            return;
          }
          if (climateAction === "schedule-remove") {
            if (actionButton.dataset.scheduleSlotId) {
              this._triggerHaptic("selection");
              this._removeScheduleComposerSlot(actionButton.dataset.scheduleSlotId);
            }
            return;
          }
          if (climateAction === "override-hold" || climateAction === "override-clear") {
            this._triggerHaptic("selection");
            if (event instanceof UIEvent && event.detail === 0) {
              this._triggerButtonBounce(actionButton);
            }
            if (climateAction === "override-hold") {
              void this._setEngineOverrideHold();
            } else {
              void this._clearEngineOverride();
            }
            return;
          }
          const state = this._getState();
          if (!state) {
            return;
          }
          if (event instanceof UIEvent && event.detail === 0) {
            this._triggerButtonBounce(actionButton);
          }
          switch (climateAction) {
            case "toggle":
              this._selectedRangeThumb = null;
              this._triggerHaptic();
              this._toggleClimate(state);
              break;
            case "decrease":
              this._changeTemperatureBy(-1);
              break;
            case "increase":
              this._changeTemperatureBy(1);
              break;
            case "mode":
              if (actionButton.dataset.mode) {
                this._selectedRangeThumb = null;
                this._triggerHaptic();
                this._setHvacMode(actionButton.dataset.mode);
              }
              break;
            default:
              break;
          }
          return;
        }
        const scheduleBackdrop = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.climateScheduleBackdrop === "true"
        );
        if (scheduleBackdrop) {
          event.preventDefault();
          event.stopPropagation();
          this._closeScheduleComposer();
          return;
        }
        if (path.some(
          (node) => node instanceof HTMLElement && node.classList?.contains("climate-schedule-expanded")
        )) {
          return;
        }
        const cardRoot = path.find((node) => node instanceof HTMLElement && node.dataset?.climateCard === "root");
        if (!cardRoot) {
          return;
        }
        if (this._scheduleComposerOpen) {
          return;
        }
        if (path.some((node) => node instanceof HTMLElement && node.dataset?.climateControl)) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        if (!this._getState()) {
          return;
        }
        if (this._suppressNextClimateTap) {
          this._suppressNextClimateTap = false;
          return;
        }
        const tapAction = String(this._config?.tap_action || "more-info");
        const doubleAction = String(this._config?.double_tap_action || "none");
        const runTap = () => {
          if (tapAction === "none") {
            return;
          }
          this._triggerPressAnimation(this.shadowRoot?.querySelector(".climate-card__content"));
          this._performTapAction();
        };
        const runDouble = () => {
          if (doubleAction === "none") {
            return;
          }
          this._triggerPressAnimation(this.shadowRoot?.querySelector(".climate-card__content"));
          this._performDoubleTapAction();
        };
        if (doubleAction !== "none" && typeof window.NodaliaUtils?.scheduleCardZoneTap === "function") {
          window.NodaliaUtils.scheduleCardZoneTap(this, {
            zone: "body",
            onSingle: runTap,
            onDouble: runDouble
          });
          return;
        }
        runTap();
      }
      _onShadowKeyDown(event) {
        if (!(event instanceof KeyboardEvent)) return;
        if (!this._scheduleComposerOpen) {
          return;
        }
        if (event.key !== "Enter") {
          return;
        }
        const target = event.composedPath()[0];
        if (target instanceof HTMLInputElement && (target.type === "time" || target.type === "number" || target.type === "text")) {
          event.preventDefault();
          event.stopPropagation();
        }
      }
      _onShadowInput(event) {
        const compactInput = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset?.climateCompactField));
        if (compactInput instanceof HTMLInputElement) {
          event.stopPropagation();
          const state = this._getState();
          const field2 = compactInput.dataset.climateCompactField;
          let value2 = Number(compactInput.value);
          if (!state || !climateFinite(value2)) {
            return;
          }
          const range = this._getTemperatureRange(state);
          const step = this._getTemperatureStep(state);
          const ratio = clamp((value2 - range.min) / Math.max(range.max - range.min, step), 0, 1);
          compactInput.closest(".climate-card__compact-slider")?.style.setProperty("--compact-progress", String(ratio));
          const valueNode = compactInput.closest(".climate-card__compact-slider")?.querySelector("[data-climate-compact-value]");
          if (valueNode instanceof HTMLElement) {
            valueNode.textContent = formatTemperature(value2, step, true, this._hass);
          }
          if (field2 === "temperature") {
            const targetNode = this.shadowRoot?.querySelector('[data-climate-readout="compact-target"]');
            if (targetNode instanceof HTMLElement) {
              targetNode.textContent = formatTemperature(value2, step, false, this._hass);
            }
            this._queueTemperatureCommit(value2, {
              immediate: event.type === "change",
              render: event.type === "change"
            });
            return;
          }
          const pair = this._getEffectiveTargetLowHigh(state);
          if (!climateFinite(pair.low) || !climateFinite(pair.high)) {
            return;
          }
          this._selectedRangeThumb = field2 === "low" ? "low" : "high";
          const constrainedValue = field2 === "low" ? this._clampRangeLowCandidate(value2, pair.high, state) : this._clampRangeHighCandidate(value2, pair.low, state);
          if (!climateFinite(constrainedValue)) {
            return;
          }
          if (constrainedValue !== value2) {
            value2 = constrainedValue;
            compactInput.value = String(value2);
            const constrainedRatio = clamp((value2 - range.min) / Math.max(range.max - range.min, step), 0, 1);
            compactInput.closest(".climate-card__compact-slider")?.style.setProperty("--compact-progress", String(constrainedRatio));
            if (valueNode instanceof HTMLElement) {
              valueNode.textContent = formatTemperature(value2, step, true, this._hass);
            }
          }
          const nextPair = field2 === "low" ? { low: value2, high: pair.high } : { low: pair.low, high: value2 };
          this._queueRangeCommit(nextPair, {
            immediate: event.type === "change",
            render: event.type === "change"
          });
          return;
        }
        const input = event.composedPath().find((node) => (node instanceof HTMLInputElement || node instanceof HTMLSelectElement) && node.dataset?.climateScheduleField);
        if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement)) {
          return;
        }
        event.stopPropagation();
        if (input.dataset?.climateScheduleField === "enabled") {
          if (event.type === "input") {
            return;
          }
          this._setScheduleComposerEnabled(input instanceof HTMLInputElement && input.checked);
          return;
        }
        const slotId = String(input.dataset.scheduleSlotId || "").trim();
        const field = String(input.dataset.climateScheduleField || "").trim();
        if (!slotId || !field) {
          return;
        }
        if ((input.type === "time" || input.type === "number") && event.type === "input") {
          this._touchScheduleDraftRevision();
          this._syncRenderSignature();
          return;
        }
        let value = input.value;
        if (field === "temperature") {
          value = Number(value);
          if (!climateFinite(value)) {
            return;
          }
        }
        this._updateScheduleComposerSlot(slotId, { [field]: value }, { render: false });
      }
      _onShadowBlur(event) {
        const input = event.composedPath()[0];
        if (!(input instanceof HTMLInputElement) || !input.dataset?.climateScheduleField || input.dataset.climateScheduleField === "enabled") {
          return;
        }
        const slotId = String(input.dataset.scheduleSlotId || "").trim();
        const field = String(input.dataset.climateScheduleField || "").trim();
        if (!slotId || !field) {
          return;
        }
        let value = input.value;
        if (field === "temperature") {
          value = Number(value);
          if (!climateFinite(value)) {
            return;
          }
        }
        this._updateScheduleComposerSlot(slotId, { [field]: value }, { render: false });
      }
      _renderSetpointScheduleButtonHtml(options = {}) {
        const scheduleLabel = this._climateScheduleText(
          "openButton",
          "Weekly setpoint schedule"
        );
        const placement = options.placement === "dial" ? "dial" : "steps";
        return `
      <button
        type="button"
        class="climate-card__schedule-button climate-card__schedule-button--${placement}"
        data-climate-action="schedule-open"
        aria-label="${escapeHtml(scheduleLabel)}"
        title="${escapeHtml(scheduleLabel)}"
      >
        <ha-icon icon="mdi:calendar-clock"></ha-icon>
      </button>
    `;
      }
      _renderSetpointScheduleSlotEditorHtml(slot, options = {}) {
        const {
          startLabel,
          endLabel,
          tempLabel,
          removeLabel,
          minTemp,
          maxTemp,
          stepAttr
        } = options;
        const selected = this._scheduleComposerSelectedSlotId === slot.id;
        return `
      <div class="climate-schedule-agenda__editor ${selected ? "is-visible" : ""}" data-schedule-slot-editor="${escapeHtml(slot.id)}">
        <label class="climate-schedule-agenda__editor-field">
          <span>${escapeHtml(startLabel)}</span>
          <input
            type="time"
            value="${escapeHtml(slot.start)}"
            data-climate-schedule-field="start"
            data-schedule-slot-id="${escapeHtml(slot.id)}"
          />
        </label>
        <label class="climate-schedule-agenda__editor-field">
          <span>${escapeHtml(endLabel)}</span>
          <input
            type="time"
            value="${escapeHtml(slot.end)}"
            data-climate-schedule-field="end"
            data-schedule-slot-id="${escapeHtml(slot.id)}"
          />
        </label>
        <label class="climate-schedule-agenda__editor-field climate-schedule-agenda__editor-field--temp">
          <span>${escapeHtml(tempLabel)}</span>
          <input
            type="number"
            min="${minTemp}"
            max="${maxTemp}"
            step="${stepAttr}"
            value="${escapeHtml(String(slot.temperature))}"
            data-climate-schedule-field="temperature"
            data-schedule-slot-id="${escapeHtml(slot.id)}"
          />
        </label>
        <button
          type="button"
          class="climate-schedule-agenda__editor-remove"
          data-climate-action="schedule-remove"
          data-schedule-slot-id="${escapeHtml(slot.id)}"
          aria-label="${escapeHtml(removeLabel)}"
          title="${escapeHtml(removeLabel)}"
        >
          <ha-icon icon="mdi:delete-outline"></ha-icon>
        </button>
      </div>
    `;
      }
      _renderSetpointScheduleDayAgendaRowHtml(day, slots, options = {}) {
        const {
          dayLabel,
          addLabel,
          emptyLabel,
          accentColor,
          temperatureStep,
          hass,
          startLabel,
          endLabel,
          tempLabel,
          removeLabel,
          minTemp,
          maxTemp,
          stepAttr
        } = options;
        const daySlots = slots.filter((slot) => slot.day === day && slot.enabled !== false).sort((left, right) => {
          const a = parseScheduleClockMinutes(left.start) ?? 0;
          const b = parseScheduleClockMinutes(right.start) ?? 0;
          return a - b;
        });
        const blocks = daySlots.map((slot) => {
          const layout = getSetpointScheduleBlockLayout(slot);
          const selected = this._scheduleComposerSelectedSlotId === slot.id;
          const tempLabelShort = formatTemperature(slot.temperature, temperatureStep, true, hass);
          return `
          <div
            class="climate-schedule-agenda__block ${selected ? "is-selected" : ""}"
            data-schedule-block-id="${escapeHtml(slot.id)}"
            style="--block-left:${layout.left.toFixed(3)}%;--block-width:${layout.width.toFixed(3)}%;"
            title="${escapeHtml(`${slot.start}–${slot.end} · ${tempLabelShort}`)}"
            aria-label="${escapeHtml(`${slot.start}–${slot.end}, ${tempLabelShort}`)}"
          >
            <span class="climate-schedule-agenda__block-grip climate-schedule-agenda__block-grip--start" data-schedule-resize="start" data-schedule-slot-id="${escapeHtml(slot.id)}" aria-hidden="true"></span>
            <span class="climate-schedule-agenda__block-body">
              <span class="climate-schedule-agenda__block-time">${escapeHtml(`${slot.start}–${slot.end}`)}</span>
              <span class="climate-schedule-agenda__block-temp">${escapeHtml(tempLabelShort)}</span>
            </span>
            <span class="climate-schedule-agenda__block-grip climate-schedule-agenda__block-grip--end" data-schedule-resize="end" data-schedule-slot-id="${escapeHtml(slot.id)}" aria-hidden="true"></span>
          </div>
        `;
        }).join("");
        const editors = daySlots.map((slot) => this._renderSetpointScheduleSlotEditorHtml(slot, {
          startLabel,
          endLabel,
          tempLabel,
          removeLabel,
          minTemp,
          maxTemp,
          stepAttr
        })).join("");
        return `
      <div class="climate-schedule-agenda__row">
        <div class="climate-schedule-agenda__row-head">
          <span class="climate-schedule-agenda__day-label">${escapeHtml(dayLabel)}</span>
          <button
            type="button"
            class="climate-schedule-agenda__day-add"
            data-climate-action="schedule-add"
            data-schedule-day="${escapeHtml(day)}"
            aria-label="${escapeHtml(addLabel)}"
            title="${escapeHtml(addLabel)}"
          >
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>
        <div class="climate-schedule-agenda__timeline-wrap">
          <div
            class="climate-schedule-agenda__track"
            data-schedule-day-track="${escapeHtml(day)}"
            style="--schedule-accent:${escapeHtml(accentColor)};"
          >
            <div class="climate-schedule-agenda__track-grid" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
            <div class="climate-schedule-agenda__blocks">
              ${blocks || `<span class="climate-schedule-agenda__track-empty">${escapeHtml(emptyLabel)}</span>`}
            </div>
          </div>
          <div class="climate-schedule-agenda__axis" aria-hidden="true">
            <span>00</span>
            <span>06</span>
            <span>12</span>
            <span>18</span>
            <span>24</span>
          </div>
        </div>
        ${editors}
      </div>
    `;
      }
      _renderScheduleComposerHtml(options = {}) {
        const {
          accentColor,
          temperatureStep,
          temperatureRange = { min: 10, max: 30 },
          hass
        } = options;
        const schedule = this._getScheduleComposerDraft();
        const title = this._climateScheduleText("popupTitle", "Weekly schedule");
        const hint = this._climateScheduleText(
          "popupHint",
          "Define time blocks and target temperatures, then save them natively in Home Assistant."
        );
        const enabledLabel = this._climateScheduleText("enabledLabel", "Enable schedule");
        const addLabel = this._climateScheduleText("addSlot", "Add block");
        const emptyLabel = this._climateScheduleText("emptyDay", "No blocks");
        const cancelLabel = this._climateScheduleText("cancel", "Cancel");
        const saveLabel = this._climateScheduleText("save", "Save schedule");
        const savingLabel = this._climateScheduleText("saving", "Saving…");
        const startLabel = this._climateScheduleText("start", "Start");
        const endLabel = this._climateScheduleText("end", "End");
        const tempLabel = this._climateScheduleText("temperature", "Setpoint");
        const removeLabel = this._climateScheduleText("remove", "Remove");
        const minTemp = temperatureRange.min;
        const maxTemp = temperatureRange.max;
        const stepAttr = typeof temperatureStep === "number" && temperatureStep > 0 ? temperatureStep : 0.5;
        const isSaving = this._scheduleComposerSaving === true;
        const closeLabel = this._climateScheduleText("close", "Close");
        const dayOrder = this._getScheduleComposerDayOrder();
        const agendaRows = dayOrder.map(
          (day) => this._renderSetpointScheduleDayAgendaRowHtml(day, schedule.slots, {
            dayLabel: this._climateScheduleText(`day.${day}`, day),
            addLabel,
            emptyLabel,
            accentColor,
            temperatureStep,
            hass,
            startLabel,
            endLabel,
            tempLabel,
            removeLabel,
            minTemp,
            maxTemp,
            stepAttr
          })
        ).join("");
        return `
      <div
        class="climate-schedule-expanded ${this._scheduleComposerOpen ? "is-open" : ""}"
        style="--climate-schedule-accent:${escapeHtml(accentColor)};"
        aria-hidden="${this._scheduleComposerOpen ? "false" : "true"}"
      >
        <div class="climate-schedule-expanded__backdrop" data-climate-schedule-backdrop="true"></div>
        <div
          class="climate-schedule-expanded__panel"
          role="dialog"
          aria-modal="true"
          aria-label="${escapeHtml(title)}"
        >
          <div class="climate-schedule-expanded__toolbar">
            <div class="climate-schedule-expanded__toolbar-lead">
              <span class="climate-schedule-expanded__toolbar-icon" aria-hidden="true">
                <ha-icon icon="mdi:calendar-clock"></ha-icon>
              </span>
              <div class="climate-schedule-expanded__toolbar-copy">
                <div class="climate-schedule-expanded__title">${escapeHtml(title)}</div>
                <div class="climate-schedule-expanded__hint">${escapeHtml(hint)}</div>
              </div>
            </div>
            <button
              type="button"
              class="climate-schedule-expanded__close"
              data-climate-action="schedule-close"
              aria-label="${escapeHtml(closeLabel)}"
              ${isSaving ? "disabled" : ""}
            >
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          ${this._renderScheduleComposerErrorHtml()}
          <label class="climate-schedule-expanded__enabled">
            <span class="climate-schedule-expanded__enabled-label">${escapeHtml(enabledLabel)}</span>
            <input
              type="checkbox"
              ${schedule.enabled ? "checked" : ""}
              data-climate-schedule-field="enabled"
            />
            <span class="climate-schedule-expanded__enabled-switch" aria-hidden="true"></span>
          </label>
          <div class="climate-schedule-agenda">
            ${agendaRows}
          </div>
          <div class="climate-schedule-expanded__actions">
            <button
              type="button"
              class="climate-schedule-expanded__btn"
              data-climate-action="schedule-close"
              ${isSaving ? "disabled" : ""}
            >
              ${escapeHtml(cancelLabel)}
            </button>
            <button
              type="button"
              class="climate-schedule-expanded__btn climate-schedule-expanded__btn--primary"
              data-climate-action="schedule-save"
              ${isSaving ? "disabled" : ""}
            >
              ${escapeHtml(isSaving ? savingLabel : saveLabel)}
            </button>
          </div>
        </div>
      </div>
    `;
      }
      _climateCardUi(key, fallback = "") {
        const hass = this._hass ?? climateDisplayHass(window.NodaliaI18n?.resolveHass?.(null));
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = climateRecord(window.NodaliaI18n?.strings?.(lang)?.climateCard);
        const enPack = climateRecord(window.NodaliaI18n?.strings?.("en")?.climateCard);
        const raw = pack?.[key] ?? enPack?.[key];
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _climateCardAria(key, fallback = "") {
        const hass = this._hass ?? climateDisplayHass(window.NodaliaI18n?.resolveHass?.(null));
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = climateRecord(climateRecord(window.NodaliaI18n?.strings?.(lang)?.climateCard).aria);
        const enPack = climateRecord(climateRecord(window.NodaliaI18n?.strings?.("en")?.climateCard).aria);
        const raw = pack?.[key] ?? enPack?.[key];
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _renderEmptyState() {
        const title = escapeHtml(this._climateCardUi("emptyTitle", "Nodalia Climate Card"));
        const body = escapeHtml(
          this._climateCardUi("emptyBody", "Set `entity` to a `climate.*` entity to show this card.")
        );
        return `
      <ha-card class="climate-card climate-card--empty">
        <div class="climate-card__empty-title">${title}</div>
        <div class="climate-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _render() {
        if (!this.isConnected) return;
        const active = this.shadowRoot?.activeElement;
        const native = active instanceof HTMLElement ? active : null;
        const attrs = native ? Array.from(native.attributes).filter((attr) => attr.name.startsWith("data-")).map((attr) => [attr.name, attr.value]) : [];
        const pendingValue = active instanceof HTMLInputElement && active.dataset.climateScheduleField && active.type !== "checkbox" ? active.value : null;
        const caret = active instanceof HTMLInputElement && ["text", "search", "tel", "url", "password"].includes(active.type) ? [active.selectionStart, active.selectionEnd] : null;
        this._renderView();
        if (native && attrs.length) {
          const next = Array.from(this.shadowRoot?.querySelectorAll(native.tagName.toLowerCase()) ?? []).find((node) => attrs.every(([key, value]) => Object.is(node.getAttribute(key), value)));
          if (next instanceof HTMLElement) {
            if (next instanceof HTMLInputElement && typeof pendingValue === "string") next.value = pendingValue;
            next.focus({ preventScroll: true });
            if (next instanceof HTMLInputElement && caret && typeof caret[0] === "number" && typeof caret[1] === "number") next.setSelectionRange(caret[0], caret[1]);
          }
        }
      }
      _renderView() {
        if (!this.shadowRoot) {
          return;
        }
        const savedScheduleAgendaScrollTop = this._captureScheduleAgendaScrollState();
        const config = this._config || normalizeConfig({});
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const isCompactCardLayout = config.layout === "compact";
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          config.entity,
          { cardClass: "climate-card" }
        );
        if (entityGuard) {
          this.shadowRoot.innerHTML = entityGuard;
          return;
        }
        const state = this._getState();
        if (!state) {
          this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(
            this._renderEmptyState(),
            { card: (config || DEFAULT_CONFIG).styles?.card }
          ) ?? this._renderEmptyState();
          return;
        }
        const title = this._getClimateName(state);
        const icon = this._getClimateIcon(state);
        const entityPicture = this._getEntityPicture(state);
        const accentColor = this._getAccentColor(state);
        const currentMode = this._getCurrentMode(state);
        const currentTemperature = this._getCurrentTemperature(state);
        const currentHumidity = this._getCurrentHumidity(state);
        const targetTemperature = this._getTargetTemperature(state);
        const temperatureRange = this._getTemperatureRange(state);
        const temperatureStep = this._getTemperatureStep(state);
        const normalizedCurrentMode = normalizeTextKey(currentMode);
        const supportsTargetTemperature = this._supportsTargetTemperature(state);
        const compactLevel = this._getCompactLevel();
        const compactLayout = compactLevel !== "default";
        const tightLayout = compactLevel === "tight";
        const modeOptions = config.show_mode_buttons !== false ? this._getOrderedModeOptions(state) : [];
        const visibleModeOptions = modeOptions.filter((mode) => normalizeTextKey(mode) !== normalizedCurrentMode);
        const showUnavailableBadge = config.show_unavailable_badge !== false && isUnavailableState(state);
        const isOff = this._isEffectiveClimateOff(state) || isUnavailableState(state);
        const darkenBubbleIconGlyph = !isOff && Boolean(window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor));
        const modeDialButtonCount = (isOff ? 0 : 1) + visibleModeOptions.length;
        const isRangeMode = !isOff && this._isDualSetpointRange(state);
        if (!isRangeMode) {
          this._selectedRangeThumb = null;
          this._lastDualRangeModeKey = null;
        } else {
          const modeKey = normalizedCurrentMode;
          if (this._lastDualRangeModeKey != null && this._lastDualRangeModeKey !== modeKey) {
            this._selectedRangeThumb = null;
          }
          this._lastDualRangeModeKey = modeKey;
        }
        const rangeBand = isRangeMode ? this._getEffectiveTargetLowHigh(state) : { low: Number.NaN, high: Number.NaN };
        const hasNumericTarget = targetTemperature !== null && climateFinite(Number(targetTemperature));
        const hasPublishedSingleTarget = !isRangeMode && supportsTargetTemperature && hasNumericTarget;
        const mainTemperaturePref = normalizeTextKey(String(config.display?.main_temperature ?? "").trim()) === "current" ? "current" : "target";
        const currentFin = currentTemperature !== null && climateFinite(Number(currentTemperature)) ? Number(currentTemperature) : Number.NaN;
        const targetFin = hasPublishedSingleTarget ? Number(targetTemperature) : Number.NaN;
        const dialThumbValue = isRangeMode ? Number.NaN : supportsTargetTemperature && hasNumericTarget ? Number(targetTemperature) : Number.NaN;
        let dialPrimaryReadoutValue;
        if (isRangeMode) {
          dialPrimaryReadoutValue = currentTemperature !== null ? currentTemperature : Number.NaN;
        } else if (mainTemperaturePref === "current") {
          dialPrimaryReadoutValue = climateFinite(currentFin) ? currentFin : climateFinite(targetFin) ? targetFin : Number.NaN;
        } else if (climateFinite(targetFin)) {
          dialPrimaryReadoutValue = targetFin;
        } else if (climateFinite(currentFin)) {
          dialPrimaryReadoutValue = currentFin;
        } else {
          dialPrimaryReadoutValue = Number.NaN;
        }
        const hass = this._hass ?? climateDisplayHass(window.NodaliaI18n?.resolveHass?.(null));
        const i18nLang = config.language ?? "auto";
        const toggleAriaLabel = window.NodaliaI18n?.translateClimateAria ? window.NodaliaI18n.translateClimateAria(hass, i18nLang, "togglePower", "Turn on or off") : "Turn on or off";
        const noSetpointDial = !isRangeMode && !(supportsTargetTemperature && hasNumericTarget);
        const tempScale = getClimateTemperatureScaleLetter(hass);
        const translateClimateMode = (mode) => window.NodaliaI18n?.translateClimateHvacLabel ? window.NodaliaI18n.translateClimateHvacLabel(hass, i18nLang, mode, false) : getModeMeta(mode).label;
        const climateOffModeLabel = escapeHtml(translateClimateMode("off"));
        const cardPaddingY = isCompactCardLayout ? 14 : tightLayout ? 12 : compactLayout ? 14 : parseSizeToPixels(styles.card.padding, 16);
        const cardPaddingX = isCompactCardLayout ? 14 : tightLayout ? 12 : compactLayout ? 14 : parseSizeToPixels(styles.card.padding, 16);
        const effectiveCardPadding = `${cardPaddingY}px ${cardPaddingX}px`;
        const effectiveCardGap = tightLayout ? "10px" : compactLayout ? "12px" : styles.card.gap;
        const supportsNullSetpointCreation = this._supportsNullSetpointCreation(state);
        const showStepControls = config.show_step_controls !== false && (supportsTargetTemperature || supportsNullSetpointCreation);
        const contentColumnGap = showStepControls ? tightLayout ? "8px" : compactLayout ? "9px" : "10px" : effectiveCardGap;
        const effectiveIconSizePx = isCompactCardLayout ? 38 : Math.max(
          48,
          Math.min(parseSizeToPixels(styles.icon.size, 58), tightLayout ? 50 : compactLayout ? 54 : 58)
        );
        const effectiveIconSize = `${effectiveIconSizePx}px`;
        const effectiveTitleSize = isCompactCardLayout ? "12px" : `${Math.max(
          14,
          Math.min(parseSizeToPixels(styles.title_size, 16), tightLayout ? 15 : compactLayout ? 15.5 : 16)
        )}px`;
        const effectiveCurrentSize = `${Math.max(
          14,
          Math.min(parseSizeToPixels(styles.current_size, 16), tightLayout ? 15 : compactLayout ? 15.5 : 16)
        )}px`;
        const effectiveTargetSize = `${Math.max(
          42,
          Math.min(parseSizeToPixels(styles.target_size, 50), tightLayout ? 44 : compactLayout ? 46 : 50)
        )}px`;
        const effectiveChipHeight = `${Math.max(
          21,
          Math.min(parseSizeToPixels(styles.chip_height, 24), tightLayout ? 22 : compactLayout ? 23 : 24)
        )}px`;
        const effectiveChipFontSize = `${Math.max(
          10,
          Math.min(parseSizeToPixels(styles.chip_font_size, 11), tightLayout ? 10 : compactLayout ? 10.5 : 11)
        )}px`;
        const effectiveChipPadding = tightLayout ? "0 9px" : compactLayout ? "0 10px" : styles.chip_padding;
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const dialMaxCapPx = Math.max(
          220,
          parseSizeToPixels(styles.dial?.max_size ?? DEFAULT_CONFIG.styles.dial.max_size, 480)
        );
        const dialSizePx = Math.max(
          220,
          Math.min(
            parseSizeToPixels(styles.dial.size, 280),
            tightLayout ? Math.min(dialMaxCapPx, 236) : compactLayout ? Math.min(dialMaxCapPx, 252) : dialMaxCapPx
          )
        );
        const dialStrokePx = Math.max(
          15,
          Math.min(parseSizeToPixels(styles.dial.stroke, 18), tightLayout ? 16 : compactLayout ? 17 : 18)
        );
        const thumbSizePx = Math.max(
          20,
          Math.min(parseSizeToPixels(styles.dial.thumb_size, 24), tightLayout ? 21 : compactLayout ? 22 : 24)
        );
        const stepControlSize = Math.max(
          40,
          Math.min(parseSizeToPixels(styles.step_control.size, 50), tightLayout ? 42 : compactLayout ? 46 : 50)
        );
        const modeControlSize = Math.max(
          26,
          Math.min(parseSizeToPixels(styles.control.size, 42) - 10, tightLayout ? 28 : compactLayout ? 29 : 30)
        );
        const modeControlRenderPx = modeDialButtonCount >= 8 ? Math.max(22, Math.round(modeControlSize - 7)) : modeDialButtonCount >= 5 ? Math.max(25, Math.round(modeControlSize - 4)) : modeControlSize;
        const modeDialButtonGap = modeDialButtonCount >= 8 ? "3px" : modeDialButtonCount >= 7 ? "4px" : modeDialButtonCount >= 5 ? tightLayout ? "4px" : "5px" : tightLayout ? "5px" : "6px";
        const interBlockGapPx = showStepControls ? tightLayout ? 16 : compactLayout ? 18 : 20 : tightLayout ? 10 : compactLayout ? 12 : 14;
        const showScheduleButton = config.show_schedule_button !== false;
        const showEngineOverride = this._engineOverride?.available === true && showScheduleButton;
        const overrideChipPx = showEngineOverride ? isCompactCardLayout ? 36 : Math.max(40, parseSizeToPixels(effectiveChipHeight, 24) + 12) : 0;
        const overrideStatusPx = showEngineOverride && this._engineOverride?.until ? tightLayout ? 18 : 20 : 0;
        const overrideBlockPx = showEngineOverride ? overrideChipPx + overrideStatusPx + interBlockGapPx : 0;
        const compactSliderCount = isRangeMode ? 2 : supportsTargetTemperature && climateFinite(targetFin) ? 1 : 0;
        const compactControlRowCount = compactSliderCount || showStepControls ? Math.max(1, compactSliderCount) : 0;
        const climateCardMinHeightPx = isCompactCardLayout ? Math.max(
          94,
          Math.round(
            cardPaddingY * 2 + effectiveIconSizePx + (compactControlRowCount ? 16 + compactControlRowCount * 48 + (compactControlRowCount - 1) * 8 : 0) + (modeDialButtonCount || config.show_schedule_button !== false ? 10 + 36 : 0) + overrideBlockPx
          )
        ) : Math.max(
          220,
          Math.round(
            cardPaddingY * 2 + effectiveIconSizePx + dialSizePx + overrideBlockPx + (showStepControls ? stepControlSize : 0) + interBlockGapPx
          )
        );
        const dialCenterGridGap = modeDialButtonCount >= 5 ? tightLayout ? "5px" : compactLayout ? "6px" : "6px" : modeDialButtonCount >= 3 ? tightLayout ? "6px" : compactLayout ? "7px" : "8px" : tightLayout ? "8px" : compactLayout ? "10px" : "12px";
        const dialCenterInsetCss = getClimateDialCenterInsetCss(modeDialButtonCount, tightLayout, compactLayout);
        const dialCenterAlignContent = modeDialButtonCount >= 5 ? "start" : "center";
        const stackedModeControlsGap = modeDialButtonCount >= 5 ? tightLayout ? "5px" : compactLayout ? "5px" : "6px" : tightLayout ? "6px" : "7px";
        const targetUnitTopEm = "0.18em";
        const targetBlockPaddingTop = "0";
        const tempSpan = Math.max(temperatureRange.max - temperatureRange.min, temperatureStep);
        const chips = [];
        let ratio;
        let dialAngle = DIAL_START_ANGLE;
        let progressLength = 0;
        let thumbPosition = { left: 50, top: 50 };
        let heatArcLen = 0;
        let coolArcLen = 0;
        let coolDashOffsetPx = 0;
        let thumbHeatPosition = { left: 50, top: 50 };
        let thumbCoolPosition = { left: 50, top: 50 };
        if (isRangeMode && climateFinite(rangeBand.low) && climateFinite(rangeBand.high)) {
          const ratioL = clamp((rangeBand.low - temperatureRange.min) / tempSpan, 0, 1);
          const ratioH = clamp((rangeBand.high - temperatureRange.min) / tempSpan, 0, 1);
          heatArcLen = Number((ratioL * DIAL_VISIBLE_LENGTH).toFixed(3));
          coolArcLen = Number(((1 - ratioH) * DIAL_VISIBLE_LENGTH).toFixed(3));
          coolDashOffsetPx = Number((-ratioH * DIAL_VISIBLE_LENGTH).toFixed(3));
          const angleL = DIAL_START_ANGLE + ratioL * DIAL_SWEEP;
          const angleH = DIAL_START_ANGLE + ratioH * DIAL_SWEEP;
          thumbHeatPosition = getDialMarkerPosition(angleL);
          thumbCoolPosition = getDialMarkerPosition(angleH);
        } else if (supportsTargetTemperature && climateFinite(dialThumbValue)) {
          ratio = (dialThumbValue - temperatureRange.min) / tempSpan;
          dialAngle = DIAL_START_ANGLE + clamp(ratio, 0, 1) * DIAL_SWEEP;
          progressLength = Number((DIAL_VISIBLE_LENGTH * clamp(ratio, 0, 1)).toFixed(3));
          thumbPosition = getDialMarkerPosition(dialAngle);
        }
        const currentRatio = currentTemperature !== null ? clamp(
          (currentTemperature - temperatureRange.min) / Math.max(temperatureRange.max - temperatureRange.min, temperatureStep),
          0,
          1
        ) : null;
        const currentAngle = currentRatio === null ? null : DIAL_START_ANGLE + currentRatio * DIAL_SWEEP;
        const currentMarkerPosition = currentAngle === null ? null : getDialMarkerPosition(currentAngle);
        const showDialCurrentMarker = !isRangeMode && currentMarkerPosition !== null;
        const dialSvgInner = isRangeMode ? `
                <circle
                  class="climate-card__dial-track"
                  cx="${DIAL_VIEWBOX_SIZE / 2}"
                  cy="${DIAL_VIEWBOX_SIZE / 2}"
                  r="${DIAL_CIRCLE_RADIUS}"
                ></circle>
                <circle
                  class="climate-card__dial-progress-heat"
                  cx="${DIAL_VIEWBOX_SIZE / 2}"
                  cy="${DIAL_VIEWBOX_SIZE / 2}"
                  r="${DIAL_CIRCLE_RADIUS}"
                ></circle>
                <circle
                  class="climate-card__dial-progress-cool"
                  cx="${DIAL_VIEWBOX_SIZE / 2}"
                  cy="${DIAL_VIEWBOX_SIZE / 2}"
                  r="${DIAL_CIRCLE_RADIUS}"
                ></circle>` : `
                <circle
                  class="climate-card__dial-track"
                  cx="${DIAL_VIEWBOX_SIZE / 2}"
                  cy="${DIAL_VIEWBOX_SIZE / 2}"
                  r="${DIAL_CIRCLE_RADIUS}"
                ></circle>
                <circle
                  class="climate-card__dial-hit"
                  data-climate-control="dial-hit"
                  cx="${DIAL_VIEWBOX_SIZE / 2}"
                  cy="${DIAL_VIEWBOX_SIZE / 2}"
                  r="${DIAL_CIRCLE_RADIUS}"
                ></circle>
                <circle
                  class="climate-card__dial-progress"
                  cx="${DIAL_VIEWBOX_SIZE / 2}"
                  cy="${DIAL_VIEWBOX_SIZE / 2}"
                  r="${DIAL_CIRCLE_RADIUS}"
                ></circle>`;
        const dialThumbsInner = isRangeMode ? `
              <span class="climate-card__dial-thumb climate-card__dial-thumb--heat${this._selectedRangeThumb === "low" ? " climate-card__dial-thumb--range-selected" : ""}" data-climate-control="dial-range-low" aria-hidden="true"></span>
              <span class="climate-card__dial-thumb climate-card__dial-thumb--cool${this._selectedRangeThumb === "high" ? " climate-card__dial-thumb--range-selected" : ""}" data-climate-control="dial-range-high" aria-hidden="true"></span>` : `
              <span class="climate-card__dial-current-marker" aria-hidden="true"></span>
              <span class="climate-card__dial-thumb" data-climate-control="dial-hit" aria-hidden="true"></span>`;
        const dialInlineVars = isRangeMode ? `--climate-thumb-heat-left:${thumbHeatPosition.left}%;--climate-thumb-heat-top:${thumbHeatPosition.top}%;--climate-thumb-cool-left:${thumbCoolPosition.left}%;--climate-thumb-cool-top:${thumbCoolPosition.top}%;--climate-heat-progress:${heatArcLen};--climate-cool-progress:${coolArcLen};--climate-cool-dashoffset:${coolDashOffsetPx}px;` : `--climate-thumb-left:${thumbPosition.left}%;--climate-thumb-top:${thumbPosition.top}%;${showDialCurrentMarker ? `--climate-current-left:${currentMarkerPosition.left}%;--climate-current-top:${currentMarkerPosition.top}%;` : ""}`;
        if (config.show_state_chip !== false) {
          chips.push(`<div class="climate-card__chip climate-card__chip--state">${escapeHtml(this._getStateLabel(state))}</div>`);
        }
        const currentTempShownInDial = !isCompactCardLayout && !isRangeMode && !noSetpointDial && mainTemperaturePref !== "current";
        if (config.show_current_temperature_chip !== false && currentTemperature !== null && (!currentTempShownInDial || this._explicitShowCurrentTempChip)) {
          chips.push(`<div class="climate-card__chip">${escapeHtml(formatTemperature(currentTemperature, temperatureStep, true, hass))}</div>`);
        }
        if (config.show_humidity_chip !== false && currentHumidity !== null) {
          chips.push(`<div class="climate-card__chip">${escapeHtml(`${Math.round(currentHumidity)}%`)}</div>`);
        }
        const currentActionMeta = climateDialActionMeta(this._getCurrentAction(state), currentMode);
        const dialPrimaryReadoutHtml = isRangeMode ? escapeHtml(
          currentTemperature !== null ? formatTemperature(currentTemperature, temperatureStep, false, hass) : formatTemperature(null, temperatureStep, false, hass)
        ) : escapeHtml(formatTemperature(dialPrimaryReadoutValue, temperatureStep, false, hass));
        const dialNoSetpointHint = window.NodaliaI18n?.translateClimateDialNoSetpointHint != null ? window.NodaliaI18n.translateClimateDialNoSetpointHint(hass, i18nLang) : "No active setpoint";
        const dialMetaHtml = isRangeMode ? `<span class="climate-card__dial-range">${escapeHtml(formatTemperatureRangeSummary(rangeBand.low, rangeBand.high, temperatureStep, hass))}</span>` : noSetpointDial ? `<span class="climate-card__dial-no-setpoint">${escapeHtml(dialNoSetpointHint)}</span>` : mainTemperaturePref === "current" && hasPublishedSingleTarget && climateFinite(targetFin) ? `<span>${escapeHtml(formatTemperature(targetFin, temperatureStep, true, hass))}</span>` : currentTemperature !== null ? `<span>${escapeHtml(formatTemperature(currentTemperature, temperatureStep, true, hass))}</span>` : "";
        const dialActionHtml = noSetpointDial && isOff ? "" : `<span class="climate-card__dial-action">
                    <ha-icon icon="${escapeHtml(currentActionMeta.icon)}"></ha-icon>
                  </span>`;
        const dialAriaLabelVariant = isRangeMode ? "rangeGroup" : noSetpointDial ? "noSetpoint" : "targetSlider";
        const dialAriaFallback = dialAriaLabelVariant === "rangeGroup" ? "Comfort range and indoor temperature" : dialAriaLabelVariant === "noSetpoint" ? "Indoor temperature; thermostat has no active target yet" : "Target temperature";
        const dialAriaLabel = window.NodaliaI18n?.translateClimateDialAria != null ? window.NodaliaI18n.translateClimateDialAria(hass, i18nLang, dialAriaLabelVariant) : dialAriaFallback;
        const ariaDialSemanticValue = climateFinite(targetFin) ? targetFin : dialPrimaryReadoutValue;
        const ariaDialValue = !isRangeMode && !noSetpointDial && climateFinite(ariaDialSemanticValue) ? ariaDialSemanticValue : null;
        const climateBaseBg = styles.card.background === "var(--ha-card-background)" ? "var(--ha-card-background, var(--card-background-color, #1c1e26))" : styles.card.background;
        const cardBackground = isOff ? climateBaseBg : `
        linear-gradient(135deg, color-mix(in srgb, ${accentColor} 22%, transparent) 0%, color-mix(in srgb, ${accentColor} 10%, transparent) 50%, transparent 100%), ${climateBaseBg}
      `.trim();
        const cardBorder = styles.card.border;
        const cardShadow = isOff ? styles.card.box_shadow : `${styles.card.box_shadow}, 0 12px 28px rgba(0, 0, 0, 0.14)`;
        const dialSurfaceBackground = styles.dial.background !== DEFAULT_CONFIG.styles.dial.background ? styles.dial.background : `radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--primary-text-color) 4%, transparent), transparent 72%)`;
        const dialTrackColor = `color-mix(in srgb, ${styles.dial.track_color} 52%, var(--primary-text-color) 48%)`;
        const dialHeatStroke = String(styles.dial.heat_color || "#f59f42").trim();
        const dialCoolStroke = String(styles.dial.cool_color || "#71c0ff").trim();
        const animations = this._getAnimationSettings();
        const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;
        const showScheduleInSteps = showScheduleButton && showStepControls;
        const showScheduleOnDial = showScheduleButton && !showStepControls;
        const scheduleButtonDialMarkup = showScheduleOnDial ? this._renderSetpointScheduleButtonHtml({ placement: "dial" }) : "";
        const scheduleButtonStepsMarkup = showScheduleInSteps ? this._renderSetpointScheduleButtonHtml({ placement: "steps" }) : "";
        const scheduleComposerMarkup = this._renderScheduleComposerHtml({
          accentColor,
          temperatureStep,
          temperatureRange,
          hass
        });
        const engineOverrideMarkup = this._renderEngineOverrideHtml();
        const dialControlsStacked = modeDialButtonCount >= 4;
        const dialModeButtonFragments = [];
        if (!isOff) {
          dialModeButtonFragments.push(`
                  <button
                    type="button"
                    class="climate-card__mode-button climate-card__mode-button--power is-active"
                    data-climate-action="toggle"
                    title="${climateOffModeLabel}"
                    aria-label="${climateOffModeLabel}"
                  >
                    <ha-icon icon="mdi:power"></ha-icon>
                  </button>`);
        }
        for (const mode of visibleModeOptions) {
          const meta = getModeMeta(mode);
          const modeLabel = translateClimateMode(mode);
          dialModeButtonFragments.push(`
                        <button
                          type="button"
                          class="climate-card__mode-button"
                          data-climate-action="mode"
                          data-mode="${escapeHtml(mode)}"
                          title="${escapeHtml(modeLabel)}"
                          aria-label="${escapeHtml(modeLabel)}"
                        >
                          <ha-icon icon="${escapeHtml(meta.icon)}"></ha-icon>
                        </button>`);
        }
        const dialControlsMarkup = dialModeButtonFragments.length === 0 ? `<div class="climate-card__dial-controls"></div>` : dialControlsStacked ? (() => {
          const rows = buildClimateDialModeButtonRows(dialModeButtonFragments);
          const rowsHtml = rows.map(
            (frags, idx) => `<div class="climate-card__dial-controls-row${idx > 0 ? " climate-card__dial-controls-row--secondary" : ""}">${frags.join("")}</div>`
          ).join("");
          return `
                <div class="climate-card__dial-controls climate-card__dial-controls--stacked">
                  ${rowsHtml}
                </div>`;
        })() : `
                <div class="climate-card__dial-controls">
                  ${dialModeButtonFragments.join("")}
                </div>`;
        const compactSlider = ({ field, label, value, color = accentColor }) => {
          if (!climateFinite(value)) {
            return "";
          }
          const compactRatio = clamp(
            (value - temperatureRange.min) / Math.max(temperatureRange.max - temperatureRange.min, temperatureStep),
            0,
            1
          );
          return `
        <label class="climate-card__compact-slider" style="--compact-progress:${compactRatio};--compact-slider-color:${escapeHtml(color)};">
          <span class="climate-card__compact-slider-label">${escapeHtml(label)}</span>
          <span class="climate-card__compact-slider-shell">
            <span class="climate-card__compact-slider-track" aria-hidden="true"></span>
            <input type="range" min="${temperatureRange.min}" max="${temperatureRange.max}" step="${temperatureStep}" value="${value}" data-climate-compact-field="${escapeHtml(field)}" aria-label="${escapeHtml(label)}" />
            <span class="climate-card__compact-slider-thumb" aria-hidden="true"></span>
          </span>
          <strong data-climate-compact-value>${escapeHtml(formatTemperature(value, temperatureStep, true, hass))}</strong>
        </label>`;
        };
        const compactSlidersMarkup = isRangeMode ? `
          ${compactSlider({ field: "low", label: translateClimateMode("heat"), value: rangeBand.low, color: dialHeatStroke })}
          ${compactSlider({ field: "high", label: translateClimateMode("cool"), value: rangeBand.high, color: dialCoolStroke })}
        ` : supportsTargetTemperature && climateFinite(targetFin) ? compactSlider({ field: "temperature", label: dialAriaLabel, value: targetFin }) : "";
        const compactTargetReadout = isRangeMode ? escapeHtml(formatTemperatureRangeSummary(rangeBand.low, rangeBand.high, temperatureStep, hass)) : `<span data-climate-readout="compact-target">${dialPrimaryReadoutHtml}</span><span class="climate-card__compact-degree">°${escapeHtml(tempScale)}</span>`;
        if (isCompactCardLayout && (isRangeMode || climateFinite(dialPrimaryReadoutValue))) {
          chips.push(`<div class="climate-card__chip climate-card__chip--target">${compactTargetReadout}</div>`);
        }
        const compactStepActionsMarkup = showStepControls ? `
        <div class="climate-card__compact-slider-actions">
          <button type="button" class="climate-card__mode-button climate-card__compact-step" data-climate-action="decrease" aria-label="${escapeHtml(this._climateCardAria("decreaseTemperature", "Decrease temperature"))}"><span>&minus;</span></button>
          <button type="button" class="climate-card__mode-button climate-card__compact-step" data-climate-action="increase" aria-label="${escapeHtml(this._climateCardAria("increaseTemperature", "Increase temperature"))}"><span>+</span></button>
        </div>` : "";
        const compactScheduleButtonMarkup = showScheduleButton ? this._renderSetpointScheduleButtonHtml({ placement: "steps" }) : "";
        const compactControlsMarkup = `
      <div class="climate-card__compact-controls-shell" data-nodalia-tap-shield="true">
        <div class="climate-card__compact-controls-inner">
          ${compactSlidersMarkup || compactStepActionsMarkup ? `
            <div class="climate-card__compact-slider-row">
              <div class="climate-card__compact-sliders climate-card__compact-sliders--${compactSliderCount <= 1 ? "single" : "range"}">${compactSlidersMarkup}</div>
              ${compactStepActionsMarkup}
            </div>` : ""}
          ${dialModeButtonFragments.length || compactScheduleButtonMarkup ? `
            <div class="climate-card__compact-modes">
              ${dialControlsMarkup}
              ${compactScheduleButtonMarkup}
            </div>` : ""}
        </div>
      </div>
      ${engineOverrideMarkup}
    `;
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --climate-card-dial-duration: ${animations.enabled ? animations.dialDuration : 0}ms;
          --climate-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          --climate-card-content-duration: ${animations.enabled ? animations.contentDuration : 0}ms;
          --climate-mode-gap: ${modeDialButtonGap};
          align-self: start;
          display: block;
          height: auto;
          max-width: 100%;
          min-height: ${climateCardMinHeightPx}px;
          width: 100%;
        }

        * {
          box-sizing: border-box;
        }

        ha-card {
          display: block;
          height: auto;
          min-height: ${climateCardMinHeightPx}px;
          overflow: hidden;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .climate-card {
          background: ${isCompactCardLayout ? cardBackground : `radial-gradient(circle at top left, color-mix(in srgb, ${accentColor} 34%, transparent) 0%, transparent 60%),
              radial-gradient(circle at 50% 38%, color-mix(in srgb, ${accentColor} 16%, transparent) 0%, transparent 64%),
              linear-gradient(180deg, color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color, #ffffff) 4%, transparent)) 0%, rgba(255, 255, 255, 0) 44%),
              ${cardBackground}`};
          border: ${cardBorder};
          border-radius: ${isCompactCardLayout ? "var(--nodalia-card-border-radius, 28px)" : styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          container-name: nodalia-climate;
          container-type: size;
          isolation: isolate;
          overflow: hidden;
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .climate-card::before {
          background: linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px);
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .climate-card::after {
          background: ${isCompactCardLayout ? `radial-gradient(circle at 18% 20%, color-mix(in srgb, ${accentColor} 34%, transparent) 0%, color-mix(in srgb, ${accentColor} 14%, transparent) 36%, transparent 66%),
              radial-gradient(ellipse 85% 70% at 86% 108%, color-mix(in srgb, ${accentColor} 14%, transparent) 0%, transparent 66%),
              linear-gradient(145deg, color-mix(in srgb, ${accentColor} 16%, transparent) 0%, transparent 68%)` : `radial-gradient(circle at 16% 14%, color-mix(in srgb, ${accentColor} 16%, transparent) 0%, transparent 52%),
              radial-gradient(ellipse 80% 65% at 86% 104%, color-mix(in srgb, ${accentColor} 14%, transparent) 0%, transparent 64%)`};
          content: "";
          inset: 0;
          opacity: ${isOff ? "0" : "1"};
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .climate-card__content {
          display: flex;
          flex-direction: column;
          gap: ${contentColumnGap};
          height: auto;
          justify-content: flex-start;
          min-height: 0;
          padding: ${effectiveCardPadding};
          position: relative;
          z-index: 1;
        }

        .climate-card__hero {
          align-items: center;
          display: grid;
          flex: 0 0 auto;
          gap: ${effectiveCardGap};
          grid-template-columns: ${effectiveIconSize} minmax(0, 1fr);
          min-height: 0;
          width: 100%;
        }

        .climate-card__icon {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            ${styles.icon.background};
          border: 0;
          border-radius: calc(${styles.icon.size} * 0.5);
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent),
            0 10px 26px rgba(0, 0, 0, 0.16);
          color: ${isOff ? styles.icon.off_color : styles.icon.on_color};
          cursor: pointer;
          display: inline-flex;
          height: ${effectiveIconSize};
          justify-content: center;
          margin: 0;
          outline: none;
          padding: 0;
          position: relative;
          transform: translateZ(0);
          transform-origin: center;
          transition:
            background 180ms ease,
            border-color 180ms ease,
            box-shadow 180ms ease,
            color 180ms ease,
            transform 160ms ease;
          width: ${effectiveIconSize};
        }

        .climate-card__icon > ha-icon {
          --mdc-icon-size: calc(${effectiveIconSize} * 0.44);
          color: ${darkenBubbleIconGlyph ? `color-mix(in srgb, var(--primary-text-color) 56%, ${accentColor})` : isOff ? styles.icon.off_color : styles.icon.on_color};
          display: inline-flex;
          height: calc(${effectiveIconSize} * 0.44);
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${effectiveIconSize} * 0.44);
        }

        .climate-card__picture {
          border-radius: inherit;
          height: 100%;
          inset: 0;
          object-fit: cover;
          position: absolute;
          width: 100%;
        }

        .climate-card__unavailable-badge {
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

        .climate-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          left: auto;
          position: static;
          top: auto;
          transform: none;
          width: 11px;
        }

        .climate-card__copy {
          display: grid;
          gap: ${tightLayout ? "8px" : "10px"};
          min-width: 0;
        }

        .climate-card__headline {
          align-items: start;
          display: grid;
          gap: ${tightLayout ? "8px" : "10px"};
          grid-template-columns: minmax(0, 1fr) auto;
          min-width: 0;
        }

        .climate-card__title {
          color: var(--primary-text-color);
          font-size: ${effectiveTitleSize};
          font-weight: 700;
          letter-spacing: -0.01em;
          line-height: 1.15;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .climate-card__chips {
          align-items: center;
          display: flex;
          flex: 0 0 auto;
          flex-wrap: wrap;
          gap: ${tightLayout ? "8px" : "10px"};
          justify-content: flex-end;
          min-width: 0;
          max-width: 100%;
        }

        .climate-card__chip {
          align-items: center;
          backdrop-filter: blur(18px);
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          color: var(--primary-text-color);
          display: inline-flex;
          font-size: ${effectiveChipFontSize};
          font-variant-numeric: tabular-nums;
          font-weight: 700;
          height: ${effectiveChipHeight};
          max-width: 100%;
          min-width: 0;
          overflow: hidden;
          padding: ${effectiveChipPadding};
          text-overflow: ellipsis;
          transition: background 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
          white-space: nowrap;
        }

        .climate-card--layout-compact {
          border-radius: var(--nodalia-card-border-radius, 28px);
        }
        .climate-card--layout-compact .climate-card__content { gap: 0; }
        .climate-card--layout-compact .climate-card__hero {
          gap: 12px;
          grid-template-columns: 38px minmax(0, 1fr);
        }
        .climate-card--layout-compact .climate-card__icon {
          background: ${isOff ? "color-mix(in srgb, var(--primary-text-color) 6%, transparent)" : `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))`};
          border-radius: 999px;
          height: 38px;
          width: 38px;
        }
        ${climate_static_2_default}

        .climate-card__compact-slider-track::before {
          background: var(--compact-slider-color, ${accentColor});
          border-radius: inherit;
          content: "";
          inset: 0 auto 0 0;
          position: absolute;
          transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
          width: calc(28px + ((100% - 28px) * var(--compact-progress, 0)));
        }
        .climate-card__compact-slider input {
          appearance: none;
          background: transparent;
          cursor: pointer;
          height: 48px;
          inset: 0 14px;
          margin: 0;
          opacity: 0;
          position: absolute;
          touch-action: pan-y;
          width: calc(100% - 28px);
        }
        .climate-card__compact-slider-actions {
          display: inline-flex;
          flex: 0 0 auto;
          gap: 12px;
          justify-content: flex-end;
          padding-block: 4px;
        }
        .climate-card--layout-compact .climate-card__compact-step {
          font-size: 20px;
          height: 36px;
          width: 36px;
        }
        .climate-card__compact-modes {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          min-width: 0;
          padding-inline: 4px;
        }
        .climate-card__compact-modes .climate-card__dial-controls { margin-top: 0; padding-top: 0; width: auto; }
        .climate-card__compact-modes .climate-card__mode-button { height: 36px; width: 36px; }
        .climate-card__compact-modes .climate-card__schedule-button {
          height: 36px;
          position: static;
          width: 36px;
        }
        .climate-card__compact-modes .climate-card__schedule-button ha-icon {
          --mdc-icon-size: 17px;
          height: 17px;
          width: 17px;
        }

        .climate-card__dial-wrap {
          align-items: center;
          display: flex;
          flex: 0 0 auto;
          justify-content: center;
          min-height: 0;
          padding-top: ${showStepControls ? "0" : tightLayout ? "0" : "2px"};
          position: relative;
        }

        .climate-card__schedule-button {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          backdrop-filter: blur(18px);
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent),
            0 6px 16px rgba(0, 0, 0, 0.12);
          color: ${isOff ? styles.icon.off_color : styles.icon.on_color};
          cursor: pointer;
          display: inline-flex;
          flex: 0 0 auto;
          height: ${stepControlSize}px;
          justify-content: center;
          margin: 0;
          outline: none;
          padding: 0;
          transform: translateZ(0);
          transition:
            background 160ms ease,
            border-color 160ms ease,
            box-shadow 160ms ease,
            color 160ms ease,
            transform 160ms ease;
          width: ${stepControlSize}px;
        }

        .climate-card__schedule-button--dial {
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            ${styles.icon.background};
          border: 0;
          bottom: ${tightLayout ? "2px" : compactLayout ? "4px" : "6px"};
          left: ${tightLayout ? "2px" : compactLayout ? "4px" : "6px"};
          position: absolute;
          z-index: 4;
        }

        .climate-card__schedule-button--steps {
          position: relative;
        }

        .climate-card__schedule-button:hover {
          transform: translateY(-1px);
        }

        .climate-card__schedule-button ha-icon {
          --mdc-icon-size: calc(${stepControlSize}px * 0.42);
          display: inline-flex;
          height: calc(${stepControlSize}px * 0.42);
          width: calc(${stepControlSize}px * 0.42);
        }

        .climate-card__override {
          align-items: center;
          display: flex;
          flex: 0 0 auto;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          min-height: 0;
        }

        .climate-card__override-chip {
          -webkit-backdrop-filter: blur(18px);
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.16);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          height: 40px;
          justify-content: center;
          letter-spacing: -0.01em;
          padding: 0;
          position: relative;
          transform: translateZ(0);
          transition: background 160ms ease, border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
          width: 40px;
        }

        .climate-card__override-chip-icon {
          align-items: center;
          background: transparent;
          border: 0;
          box-shadow: none;
          color: color-mix(in srgb, ${accentColor} 82%, var(--primary-text-color));
          display: inline-flex;
          flex: 0 0 auto;
          height: 100%;
          justify-content: center;
          width: 100%;
        }

        .climate-card__override-chip-copy {
          clip: rect(0 0 0 0);
          clip-path: inset(50%);
          height: 1px;
          overflow: hidden;
          position: absolute;
          white-space: nowrap;
          width: 1px;
        }

        .climate-card__override-chip-label {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .climate-card__override-chip:hover:not(:disabled) {
          border-color: color-mix(in srgb, ${accentColor} 46%, transparent);
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 12%, transparent),
            0 16px 32px color-mix(in srgb, ${accentColor} 18%, rgba(0, 0, 0, 0.18));
          transform: translateY(-1px);
        }

        .climate-card__override-chip:disabled {
          cursor: default;
          opacity: 0.55;
        }

        .climate-card__override-chip ha-icon {
          --mdc-icon-size: 15px;
          display: inline-flex;
          height: 15px;
          width: 15px;
        }

        .climate-card__override-chip.is-active {
          background:
            radial-gradient(circle at top left, color-mix(in srgb, ${accentColor} 18%, transparent), transparent 60%),
            color-mix(in srgb, ${accentColor} 16%, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
          border-color: color-mix(in srgb, ${accentColor} 42%, transparent);
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 10%, transparent),
            0 14px 30px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.18));
        }

        .climate-card__override-chip--clear {
          color: var(--primary-text-color);
        }

        .climate-card__override-chip--clear .climate-card__override-chip-icon {
          color: var(--primary-text-color);
        }

        .climate-card--layout-compact .climate-card__override {
          box-sizing: border-box;
          margin-top: 10px;
          padding-inline: 4px;
          width: 100%;
        }

        .climate-card--layout-compact .climate-card__override-chip {
          box-sizing: border-box;
          flex: 0 0 36px;
          height: 36px;
          padding: 0;
          width: 36px;
        }

        .climate-card--layout-compact .climate-card__override-chip-icon {
          height: 100%;
          width: 100%;
        }

        .climate-card--layout-compact .climate-card__override-chip-label,
        .climate-card--layout-compact .climate-card__override-chip span {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .climate-card--layout-compact .climate-card__override-status {
          flex: 1 0 100%;
          justify-content: center;
          text-align: center;
        }

        .climate-card__override-status {
          align-items: center;
          background: color-mix(in srgb, ${accentColor} 10%, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
          border: 1px solid color-mix(in srgb, ${accentColor} 18%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          color: var(--secondary-text-color);
          display: inline-flex;
          font-size: 11px;
          font-weight: 650;
          gap: 7px;
          line-height: 1.3;
          max-width: 100%;
          overflow-wrap: anywhere;
          padding: 5px 10px;
        }

        .climate-card__override-status-dot {
          background: ${accentColor};
          border-radius: 50%;
          box-shadow: 0 0 0 4px color-mix(in srgb, ${accentColor} 14%, transparent);
          flex: 0 0 auto;
          height: 7px;
          width: 7px;
        }
        ${climate_static_1_default}


        .climate-card__dial {
          --climate-angle: ${dialAngle}deg;
          --climate-progress-length: ${progressLength};
          --climate-dial-size: ${dialSizePx}px;
          --climate-thumb-size: ${thumbSizePx}px;
          align-self: center;
          aspect-ratio: 1;
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
          background: ${dialSurfaceBackground};
          border: 0;
          border-radius: 50%;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 18px 38px rgba(0, 0, 0, 0.16);
          box-sizing: border-box;
          cursor: ${supportsTargetTemperature && !isRangeMode ? "grab" : "default"};
          flex-shrink: 0;
          height: auto;
          max-width: 100%;
          position: relative;
          touch-action: none;
          transform: translateZ(0) scale(1);
          transform-origin: center;
          transition:
            background 220ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 220ms cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
          user-select: none;
          -webkit-user-select: none;
          width: min(var(--climate-dial-size), 100%);
        }

        @supports (width: 1cqw) {
          .climate-card__dial {
            width: min(var(--climate-dial-size), 100%, 94cqw);
          }
        }

        .climate-card__dial:active {
          cursor: ${supportsTargetTemperature && !isRangeMode ? "grabbing" : "default"};
        }

        .climate-card__dial--dual-range {
          cursor: default;
        }

        .climate-card__dial--no-setpoint {
          cursor: default;
        }

        .climate-card__dial--no-setpoint .climate-card__dial-hit {
          opacity: 0;
          pointer-events: none;
        }

        .climate-card__dial--no-setpoint .climate-card__dial-thumb:not(.climate-card__dial-current-marker) {
          opacity: 0;
          pointer-events: none;
        }

        .climate-card__dial--no-setpoint .climate-card__dial-progress {
          opacity: 0.2;
        }

        .climate-card__dial-no-setpoint {
          color: var(--secondary-text-color);
          font-size: 0.9em;
          font-weight: 600;
          letter-spacing: 0.01em;
          line-height: 1.25;
          text-align: center;
        }

        .climate-card__dial--dual-range .climate-card__dial-thumb--heat,
        .climate-card__dial--dual-range .climate-card__dial-thumb--cool {
          cursor: grab;
          pointer-events: auto;
        }

        .climate-card__dial--dual-range .climate-card__dial-thumb--heat {
          left: var(--climate-thumb-heat-left, 50%);
          top: var(--climate-thumb-heat-top, 50%);
          z-index: 3;
        }

        .climate-card__dial--dual-range .climate-card__dial-thumb--cool {
          left: var(--climate-thumb-cool-left, 50%);
          top: var(--climate-thumb-cool-top, 50%);
          z-index: 4;
        }

        .climate-card__dial--dual-range .climate-card__dial-thumb--cool::after {
          background: color-mix(in srgb, ${dialCoolStroke} 22%, rgba(255, 255, 255, 0.96));
        }

        .climate-card__dial--dual-range .climate-card__dial-thumb--heat::after {
          background: color-mix(in srgb, ${dialHeatStroke} 18%, rgba(255, 255, 255, 0.96));
        }

        .climate-card__dial--dual-range .climate-card__dial-thumb--range-selected {
          box-shadow:
            0 0 0 2px color-mix(in srgb, ${accentColor} 50%, transparent),
            0 0 0 9px color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 0 26px color-mix(in srgb, ${accentColor} 38%, transparent),
            0 10px 26px rgba(0, 0, 0, 0.22);
          transform: translate(-50%, -50%) scale(1.1);
          z-index: 6;
        }

        .climate-card__dial--dual-range .climate-card__dial-thumb--heat.climate-card__dial-thumb--range-selected::after {
          box-shadow: 0 0 0 2px color-mix(in srgb, ${dialHeatStroke} 55%, transparent);
        }

        .climate-card__dial--dual-range .climate-card__dial-thumb--cool.climate-card__dial-thumb--range-selected::after {
          box-shadow: 0 0 0 2px color-mix(in srgb, ${dialCoolStroke} 55%, transparent);
        }

        .climate-card__dial-progress-heat,
        .climate-card__dial-progress-cool {
          fill: none;
          stroke-linecap: round;
          stroke-width: ${dialStrokePx};
          transform: rotate(${DIAL_START_ANGLE}deg);
          transform-origin: ${DIAL_VIEWBOX_SIZE / 2}px ${DIAL_VIEWBOX_SIZE / 2}px;
        }

        .climate-card__dial-progress-heat {
          stroke: ${dialHeatStroke};
          stroke-dasharray: var(--climate-heat-progress, 0) ${DIAL_CIRCUMFERENCE};
          opacity: 0.94;
          transition:
            stroke-dasharray var(--climate-card-dial-duration) ease-out,
            opacity 180ms ease;
        }

        .climate-card__dial-progress-cool {
          stroke: ${dialCoolStroke};
          stroke-dasharray: var(--climate-cool-progress, 0) ${DIAL_CIRCUMFERENCE};
          stroke-dashoffset: var(--climate-cool-dashoffset, 0px);
          opacity: 0.94;
          transition:
            stroke-dasharray var(--climate-card-dial-duration) ease-out,
            stroke-dashoffset var(--climate-card-dial-duration) ease-out,
            opacity 180ms ease;
        }

        .climate-card__dial-svg {
          display: block;
          height: 100%;
          overflow: visible;
          width: 100%;
        }

        .climate-card__dial-track,
        .climate-card__dial-hit,
        .climate-card__dial-progress {
          fill: none;
          stroke-dasharray: ${DIAL_VISIBLE_LENGTH} ${DIAL_HIDDEN_LENGTH};
          stroke-linecap: round;
          stroke-width: ${dialStrokePx};
          transform: rotate(${DIAL_START_ANGLE}deg);
          transform-origin: ${DIAL_VIEWBOX_SIZE / 2}px ${DIAL_VIEWBOX_SIZE / 2}px;
        }

        .climate-card__dial-track {
          stroke: ${dialTrackColor};
        }

        .climate-card__dial-hit {
          cursor: ${supportsTargetTemperature ? "grab" : "default"};
          pointer-events: stroke;
          stroke: transparent;
          stroke-width: ${dialStrokePx + 22};
        }

        .climate-card__dial-progress {
          filter: drop-shadow(0 0 0 transparent);
          opacity: 0.94;
          stroke: ${accentColor};
          stroke-dasharray: var(--climate-progress-length) ${DIAL_CIRCUMFERENCE};
          transition:
            stroke var(--climate-card-dial-duration) ease,
            stroke-dasharray var(--climate-card-dial-duration) ease-out,
            filter 180ms ease,
            opacity 180ms ease;
        }

        .climate-card__dial-thumb {
          background: transparent;
          border-radius: 50%;
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--primary-text-color) 4%, transparent),
            0 0 0 6px color-mix(in srgb, var(--primary-text-color) 5%, transparent),
            0 0 18px color-mix(in srgb, ${accentColor} 12%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.18);
          height: var(--climate-thumb-size);
          left: var(--climate-thumb-left, 50%);
          pointer-events: auto;
          position: absolute;
          top: var(--climate-thumb-top, 50%);
          transform: translate(-50%, -50%) scale(1);
          transition:
            left var(--climate-card-dial-duration) ease-out,
            top var(--climate-card-dial-duration) ease-out,
            transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color var(--climate-card-dial-duration) ease,
            box-shadow var(--climate-card-dial-duration) ease,
            background var(--climate-card-dial-duration) ease;
          width: var(--climate-thumb-size);
          z-index: 2;
        }

        .climate-card__dial-thumb::before {
          -webkit-backdrop-filter: blur(16px);
          backdrop-filter: blur(16px);
          background: radial-gradient(circle, color-mix(in srgb, var(--primary-text-color) 14%, transparent) 0%, color-mix(in srgb, var(--primary-text-color) 8%, transparent) 38%, color-mix(in srgb, var(--primary-text-color) 3%, transparent) 58%, transparent 76%);
          border: 0;
          border-radius: 50%;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          content: "";
          inset: 0;
          position: absolute;
        }

        .climate-card__dial-thumb::after {
          content: "";
          height: 82%;
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 82%;
          background: rgba(255, 255, 255, 0.96);
          border-radius: 50%;
          box-shadow: 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 6%, transparent);
        }

        .climate-card__dial-current-marker {
          background: rgba(255, 255, 255, 0.94);
          border: 2px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent);
          border-radius: 50%;
          box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          height: calc(var(--climate-thumb-size) * 0.5);
          left: var(--climate-current-left, 50%);
          opacity: ${currentAngle === null ? "0" : "1"};
          pointer-events: none;
          position: absolute;
          top: var(--climate-current-top, 50%);
          transform: translate(-50%, -50%);
          transition:
            left var(--climate-card-dial-duration) ease-out,
            top var(--climate-card-dial-duration) ease-out,
            opacity var(--climate-card-dial-duration) ease;
          width: calc(var(--climate-thumb-size) * 0.5);
          z-index: 1;
        }

        .climate-card__dial.is-dragging .climate-card__dial-progress,
        .climate-card__dial.is-dragging .climate-card__dial-progress-heat,
        .climate-card__dial.is-dragging .climate-card__dial-progress-cool,
        .climate-card__dial.is-dragging .climate-card__dial-thumb,
        .climate-card__dial.is-dragging .climate-card__dial-thumb--heat,
        .climate-card__dial.is-dragging .climate-card__dial-thumb--cool,
        .climate-card__dial.is-dragging .climate-card__dial-current-marker {
          transition: none !important;
        }

        .climate-card__dial.is-dragging {
          background:
            radial-gradient(circle at 24% 18%, color-mix(in srgb, var(--primary-text-color) 10%, transparent), transparent 30%),
            linear-gradient(
              180deg,
              color-mix(in srgb, ${styles.dial.background} 90%, color-mix(in srgb, var(--primary-text-color) 5%, transparent)) 0%,
              color-mix(in srgb, ${styles.dial.background} 94%, rgba(0, 0, 0, 0.14)) 100%
            );
          border-color: color-mix(in srgb, ${accentColor} 18%, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 24px 44px rgba(0, 0, 0, 0.2);
          transform: translateZ(0) scale(1.03);
        }

        .climate-card__dial.is-dragging .climate-card__dial-progress {
          filter: drop-shadow(0 0 10px color-mix(in srgb, ${accentColor} 24%, transparent));
          opacity: 1;
        }

        .climate-card__dial.is-dragging .climate-card__dial-progress-heat {
          filter: drop-shadow(0 0 10px color-mix(in srgb, ${dialHeatStroke} 38%, transparent));
          opacity: 1;
        }

        .climate-card__dial.is-dragging .climate-card__dial-progress-cool {
          filter: drop-shadow(0 0 10px color-mix(in srgb, ${dialCoolStroke} 38%, transparent));
          opacity: 1;
        }

        .climate-card__dial.is-dragging .climate-card__dial-thumb,
        .climate-card__dial.is-dragging .climate-card__dial-thumb--heat,
        .climate-card__dial.is-dragging .climate-card__dial-thumb--cool {
          animation: climate-card-dial-thumb-pop 260ms cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
          background: transparent;
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 0 0 7px color-mix(in srgb, ${accentColor} 12%, color-mix(in srgb, var(--primary-text-color) 4%, transparent)),
            0 0 22px color-mix(in srgb, ${accentColor} 18%, transparent),
            0 18px 34px rgba(0, 0, 0, 0.24);
          transform: translate(-50%, -50%) scale(1.15);
        }

        .climate-card__dial-center {
          align-content: ${dialCenterAlignContent};
          display: grid;
          gap: ${dialCenterGridGap};
          inset: ${dialCenterInsetCss};
          justify-items: center;
          pointer-events: auto;
          position: absolute;
          text-align: center;
          transform: scale(1);
          transition:
            opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 1;
        }

        .climate-card__target {
          color: var(--primary-text-color);
          display: inline-block;
          font-size: ${effectiveTargetSize};
          font-weight: 500;
          letter-spacing: -0.06em;
          line-height: 0.94;
          min-height: calc(${effectiveTargetSize} * 0.94);
          min-width: 0;
          padding-right: calc(${effectiveTargetSize} * 0.34);
          padding-top: ${targetBlockPaddingTop};
          pointer-events: none;
          position: relative;
          transition: color var(--climate-card-dial-duration) ease;
          white-space: nowrap;
        }

        .climate-card__dial.is-dragging .climate-card__dial-center {
          transform: scale(1.02);
        }

        .climate-card__target-value {
          display: inline-block;
          transition: opacity 140ms ease;
        }

        .climate-card__target-unit {
          align-items: flex-start;
          color: var(--primary-text-color);
          display: inline-flex;
          font-size: calc(${effectiveTargetSize} * 0.24);
          font-weight: 500;
          gap: 0.04em;
          letter-spacing: 0;
          line-height: 1;
          opacity: 0.92;
          position: absolute;
          right: 0;
          top: ${targetUnitTopEm};
        }

        .climate-card__target-degree,
        .climate-card__target-scale {
          display: inline-block;
          line-height: 1;
        }

        .climate-card__target-degree {
          transform: translateY(-0.06em);
        }

        .climate-card__divider {
          background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
          border-radius: 999px;
          height: 1px;
          pointer-events: none;
          width: clamp(56px, 50%, 96px);
        }

        .climate-card__dial-meta {
          align-items: center;
          color: var(--primary-text-color);
          display: flex;
          flex-wrap: wrap;
          font-size: ${effectiveCurrentSize};
          gap: ${tightLayout ? "10px" : "12px"};
          justify-content: center;
          line-height: 1;
          pointer-events: none;
        }

        .climate-card__dial-range {
          font-size: calc(${effectiveCurrentSize} * 0.92);
          font-weight: 500;
          letter-spacing: -0.02em;
          max-width: 100%;
          text-align: center;
        }

        .climate-card__dial-action {
          align-items: center;
          display: inline-flex;
          justify-content: center;
        }

        .climate-card__dial-action ha-icon {
          --mdc-icon-size: ${tightLayout ? "15px" : compactLayout ? "16px" : "17px"};
          color: ${accentColor};
          display: inline-flex;
          height: ${tightLayout ? "15px" : compactLayout ? "16px" : "17px"};
          transition: color var(--climate-card-dial-duration) ease;
          width: ${tightLayout ? "15px" : compactLayout ? "16px" : "17px"};
        }

        .climate-card__dial-controls {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: var(--climate-mode-gap, ${tightLayout ? "8px" : "10px"});
          justify-content: center;
          margin-top: 2px;
          pointer-events: auto;
          width: 100%;
        }

        .climate-card__dial-controls--stacked {
          flex-direction: column;
          flex-wrap: nowrap;
          gap: ${stackedModeControlsGap};
        }

        .climate-card__dial-controls-row {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: var(--climate-mode-gap, ${tightLayout ? "8px" : "10px"});
          justify-content: center;
          width: 100%;
        }

        .climate-card__dial-controls-row--secondary {
          justify-content: center;
        }

        .climate-card__mode-button,
        .climate-card__step-button {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent),
            0 6px 16px rgba(0, 0, 0, 0.12);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          justify-content: center;
          margin: 0;
          outline: none;
          padding: 0;
          pointer-events: auto;
          position: relative;
          transform: translateZ(0);
          transform-origin: center;
          transition:
            background 160ms ease,
            border-color 160ms ease,
            transform 160ms ease,
            box-shadow 160ms ease,
            color 160ms ease;
        }

        .climate-card__mode-button {
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          height: ${modeControlRenderPx}px;
          width: ${modeControlRenderPx}px;
        }

        .climate-card__mode-button:hover,
        .climate-card__step-button:hover {
          transform: translateY(-1px);
        }

        :is(.climate-card__icon, .climate-card__schedule-button, .climate-card__mode-button, .climate-card__step-button):active:not(:disabled),
        :is(.climate-card__icon, .climate-card__schedule-button, .climate-card__mode-button, .climate-card__step-button).is-pressing:not(:disabled) {
          animation: climate-card-button-bounce var(--climate-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        .climate-card__mode-button--power {
          border-color: color-mix(in srgb, ${accentColor} 32%, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
        }

        .climate-card__mode-button.is-active {
          background: color-mix(in srgb, ${accentColor} 18%, ${styles.control.accent_background});
          border-color: color-mix(in srgb, ${accentColor} 48%, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
          color: ${styles.control.accent_color};
        }

        .climate-card__mode-button ha-icon {
          --mdc-icon-size: calc(${modeControlRenderPx}px * 0.46);
          display: inline-flex;
          height: calc(${modeControlRenderPx}px * 0.46);
          width: calc(${modeControlRenderPx}px * 0.46);
        }

        .climate-card__steps {
          align-items: center;
          align-self: center;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border-radius: 999px;
          display: inline-flex;
          flex: 0 0 auto;
          gap: ${tightLayout ? "8px" : compactLayout ? "10px" : "12px"};
          justify-content: center;
          padding: 5px;
        }

        .climate-card__hero--entering {
          animation: climate-card-fade-up calc(var(--climate-card-content-duration) * 0.9) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .climate-card__dial-wrap--entering {
          animation: climate-card-fade-up var(--climate-card-content-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 40ms;
        }

        .climate-card__dial-wrap--entering .climate-card__dial {
          animation: climate-card-dial-bloom calc(var(--climate-card-content-duration) * 1.02) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        .climate-card__dial-wrap--entering .climate-card__dial-center {
          animation: climate-card-dial-center-bloom calc(var(--climate-card-content-duration) * 0.92) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 70ms;
        }

        .climate-card__steps--entering {
          animation: climate-card-fade-up calc(var(--climate-card-content-duration) * 0.88) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 90ms;
        }

        .climate-card__step-button {
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          color: var(--primary-text-color);
          font-size: calc(${stepControlSize}px * 0.8);
          height: ${stepControlSize}px;
          line-height: 1;
          width: ${stepControlSize}px;
        }

        .climate-card__step-button span {
          align-items: center;
          display: inline-flex;
          font-size: calc(${stepControlSize}px * 0.72);
          height: 100%;
          justify-content: center;
          line-height: 1;
          transform: translateY(-0.04em);
          width: 100%;
        }
        ${climate_static_0_default}


        ${animations.enabled ? "" : `
        ha-card,
        .climate-card,
        .climate-card * {
          animation: none !important;
          transition: none !important;
        }
        `}

        @media (max-width: 560px) {
          .climate-card__headline {
            grid-template-columns: minmax(0, 1fr);
          }

          .climate-card__chips {
            justify-content: flex-start;
          }
        }

        @media (max-width: 420px) {
          .climate-card--layout-compact .climate-card__hero {
            grid-template-columns: 50px minmax(0, 1fr);
          }

          .climate-card--layout-compact .climate-card__icon {
            height: 50px;
            width: 50px;
          }

          .climate-card--layout-compact .climate-card__icon > ha-icon {
            --mdc-icon-size: 23px;
            height: 23px;
            width: 23px;
          }
        }
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <ha-card class="climate-card climate-card--${escapeHtml(compactLevel)} ${isCompactCardLayout ? "climate-card--layout-compact" : "climate-card--layout-circular"}" style="--accent-color:${escapeHtml(accentColor)};">
        <div class="climate-card__content" data-climate-card="root">
          <div class="climate-card__hero ${shouldAnimateEntrance ? "climate-card__hero--entering" : ""}">
            <button
              type="button"
              class="climate-card__icon"
              data-climate-action="toggle"
              aria-label="${escapeHtml(toggleAriaLabel)}"
            >
              ${entityPicture ? `<img class="climate-card__picture" src="${escapeHtml(entityPicture)}" alt="" loading="lazy" />` : `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>`}
              ${showUnavailableBadge ? `<span class="climate-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
            </button>
            <div class="climate-card__copy">
              <div class="climate-card__headline">
                <div class="climate-card__title">${escapeHtml(title)}</div>
                ${chips.length ? `<div class="climate-card__chips">${chips.join("")}</div>` : ""}
              </div>
            </div>
          </div>

          ${isCompactCardLayout ? compactControlsMarkup : `
          <div class="climate-card__dial-wrap ${shouldAnimateEntrance ? "climate-card__dial-wrap--entering" : ""}">
            ${scheduleButtonDialMarkup}
            <div
              class="climate-card__dial${isRangeMode ? " climate-card__dial--dual-range" : ""}${noSetpointDial ? " climate-card__dial--no-setpoint" : ""}"
              data-climate-control="dial"
              role="${isRangeMode || noSetpointDial ? "group" : "slider"}"
              aria-label="${escapeHtml(dialAriaLabel)}"
              ${!isRangeMode && !noSetpointDial && ariaDialValue !== null ? `aria-valuemin="${temperatureRange.min}" aria-valuemax="${temperatureRange.max}" aria-valuenow="${ariaDialValue}"` : ""}
              ${noSetpointDial ? 'aria-disabled="true"' : ""}
              style="${dialInlineVars}"
            >
              <svg class="climate-card__dial-svg" viewBox="0 0 ${DIAL_VIEWBOX_SIZE} ${DIAL_VIEWBOX_SIZE}" aria-hidden="true">
                ${dialSvgInner}
              </svg>
              ${dialThumbsInner}
              <div class="climate-card__dial-center">
                <div class="climate-card__target">
                  <span class="climate-card__target-value" data-climate-readout="target">${dialPrimaryReadoutHtml}</span>
                  <span class="climate-card__target-unit"><span class="climate-card__target-degree">°</span><span class="climate-card__target-scale">${escapeHtml(tempScale)}</span></span>
                </div>
                <div class="climate-card__divider"></div>
                <div class="climate-card__dial-meta">
                  ${dialMetaHtml}
                  ${dialActionHtml}
                </div>
                ${dialControlsMarkup}
              </div>
            </div>
          </div>

          ${engineOverrideMarkup}

          ${showStepControls ? `
                <div class="climate-card__steps ${shouldAnimateEntrance ? "climate-card__steps--entering" : ""}">
                  <button
                    type="button"
                    class="climate-card__step-button"
                    data-climate-action="decrease"
                    aria-label="${escapeHtml(this._climateCardAria("decreaseTemperature", "Decrease temperature"))}"
                  >
                    <span>&minus;</span>
                  </button>
                  ${scheduleButtonStepsMarkup}
                  <button
                    type="button"
                    class="climate-card__step-button"
                    data-climate-action="increase"
                    aria-label="${escapeHtml(this._climateCardAria("increaseTemperature", "Increase temperature"))}"
                  >
                    <span>+</span>
                  </button>
                </div>
              ` : ""}
          `}
        </div>
      </ha-card>
      ${scheduleComposerMarkup}
    `;
        if (shouldAnimateEntrance) {
          this._scheduleEntranceAnimationReset(animations.contentDuration + 120);
        }
        this._syncRenderSignature();
        this._restoreScheduleAgendaScrollState(savedScheduleAgendaScrollTop);
      }
    }
    _lazyNodaliaClimateCard = NodaliaClimateCard;
    return NodaliaClimateCard;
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

  // src/cards/climate/climate-editor.ts
  async function refreshClimateEditorEngineStatus(editor) {
    const backend = typeof window !== "undefined" ? window.NodaliaBackend : null;
    if (!backend || typeof backend.getEditorEngineStatus !== "function" || !editor._hass || editor._engineStatusInFlight) {
      return;
    }
    if (!editor.isConnected) return;
    const generation = editor._engineRequestGeneration;
    const hass = editor._hass;
    editor._engineStatusInFlight = true;
    try {
      const engine = await backend.getEditorEngineStatus(hass);
      if (!editor.isConnected || generation !== editor._engineRequestGeneration) return;
      const signature = window.NodaliaUtils?.engineStatusSignature?.(engine) ?? "";
      if (signature === editor._engineStatusSignature) {
        return;
      }
      editor._engineStatus = engine;
      editor._engineStatusSignature = signature;
      if (editor.isConnected && editor.shadowRoot) {
        const focusState = editor._captureFocusState();
        editor._render();
        editor._restoreFocusState(focusState);
      }
    } catch (_error) {
    } finally {
      if (generation === editor._engineRequestGeneration) editor._engineStatusInFlight = false;
    }
  }
  function climateEditorEngineSchedulesActive(editor) {
    return editor?._engineStatus?.available === true && editor._engineStatus?.caps?.climateSchedules === true;
  }
  function renderClimateEditorEngineBannerHtml(editor) {
    return window.NodaliaUtils?.renderEditorEngineBannerHtml?.({
      engine: editor?._engineStatus,
      label: (key) => editor._editorLabel(key),
      fullWidthClass: "",
      extraRows: editor?._engineStatus?.caps?.climateOverrides === true ? [
        window.NodaliaUtils?.applyLabelValues?.(editor._editorLabel("ed.engine.climate_overrides_hint"), {
          hold: editor._editorLabel("ed.climate.override_2h"),
          resume: editor._editorLabel("ed.climate.override_clear")
        }) || ""
      ] : []
    }) || "";
  }
  function renderClimateEditorScheduleSectionHtml(editor, config) {
    const engineActive = climateEditorEngineSchedulesActive(editor);
    const weekStartsField = editor._renderSelectField(
      "ed.climate.schedule_week_starts_on",
      "setpoint_schedule_week_starts_on",
      config.setpoint_schedule_week_starts_on === "sunday" ? "sunday" : "monday",
      [
        { value: "monday", label: "ed.climate.schedule_week_starts_monday" },
        { value: "sunday", label: "ed.climate.schedule_week_starts_sunday" }
      ]
    );
    if (engineActive) {
      return `
      ${renderClimateEditorEngineBannerHtml(editor)}
      ${weekStartsField}
    `;
    }
    return `
    <div class="editor-engine-note">${escapeHtml(editor._editorLabel("ed.engine.offline_hint"))}</div>
    ${editor._renderTextField("ed.climate.schedule_webhook", "setpoint_schedule_webhook", config.setpoint_schedule_webhook || "", {
      placeholder: "nodalia_climate_setpoint_schedule",
      fullWidth: true
    })}
    ${editor._renderTextField("ed.climate.schedule_helper", "setpoint_schedule_helper", config.setpoint_schedule_helper || "", {
      placeholder: "input_text.nodalia_climate_schedule_salon",
      fullWidth: true
    })}
    ${weekStartsField}
    ${editor._renderCheckboxField(
      "ed.calendar.allow_webhooks_non_admin",
      "security.allow_webhooks_for_non_admin",
      config.security?.allow_webhooks_for_non_admin === true
    )}
  `;
  }
  var _lazyNodaliaClimateCardEditor;
  function loadNodaliaClimateCardEditor() {
    if (_lazyNodaliaClimateCardEditor) {
      return _lazyNodaliaClimateCardEditor;
    }
    class NodaliaClimateCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._hassContext = null;
        this._entityOptionsSignature = "";
        this._showStyleSection = false;
        this._showAnimationSection = false;
        this._showTapActionsSection = false;
        this._pendingEditorControlTags = /* @__PURE__ */ new Set();
        this._engineStatus = null;
        this._engineStatusSignature = "";
        this._engineStatusInFlight = false;
        this._engineRequestGeneration = 0;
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
        void refreshClimateEditorEngineStatus(this);
      }
      disconnectedCallback() {
        this._detachEditorShadowListeners();
        window.NodaliaUtils?.releaseEditorDialogLayoutFix?.(this);
        this._engineRequestGeneration++;
        this._engineStatusInFlight = false;
      }
      set hass(hass) {
        const context = captureHassContext(hass);
        const changedContext = !this._hassContext || !sameHassContext(this._hassContext, context);
        this._hassContext = context;
        if (changedContext) {
          this._engineRequestGeneration++;
          this._engineStatusInFlight = false;
          this._engineStatus = null;
          this._engineStatusSignature = "";
        }
        const nextSignature = this._getEntityOptionsSignature(hass);
        const shouldRender = changedContext || !this._hass || nextSignature !== this._entityOptionsSignature || !this.shadowRoot?.firstChild;
        this._hass = hass;
        this._entityOptionsSignature = nextSignature;
        if (!shouldRender) {
          void refreshClimateEditorEngineStatus(this);
          return;
        }
        const focusState = this._captureFocusState();
        this._render();
        this._restoreFocusState(focusState);
        void refreshClimateEditorEngineStatus(this);
      }
      setConfig(config) {
        const focusState = this._captureFocusState();
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._render();
        this._restoreFocusState(focusState);
        void refreshClimateEditorEngineStatus(this);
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
        return window.NodaliaUtils.editorFilteredStatesSignature?.(hass, this._config?.language, (id) => id.startsWith("climate.")) ?? "";
      }
      _getClimateEntityOptions() {
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId]) => entityId.startsWith("climate.")).map(([entityId, state]) => {
          const friendlyName = String(state?.attributes?.friendly_name || "").trim();
          return {
            value: entityId,
            label: friendlyName || entityId,
            displayLabel: friendlyName && friendlyName !== entityId ? `${friendlyName} (${entityId})` : entityId
          };
        }).sort((left, right) => left.label.localeCompare(right.label, sortLoc, { sensitivity: "base" }) || left.value.localeCompare(right.value, sortLoc, { sensitivity: "base" }));
        const currentValue = String(this._config?.entity || "").trim();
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
          case "number": {
            return parseFiniteNumericValue(input.value) ?? void 0;
          }
          case "color":
            return formatEditorColorFromHex(input.value, Number(input.dataset.alpha || 1));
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
        if (toggleButton.dataset.editorToggle === "styles") {
          this._showStyleSection = !this._showStyleSection;
          this._render();
          return;
        }
        if (toggleButton.dataset.editorToggle === "animations") {
          this._showAnimationSection = !this._showAnimationSection;
          this._render();
          return;
        }
        if (toggleButton.dataset.editorToggle === "tap_actions") {
          this._showTapActionsSection = !this._showTapActionsSection;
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
        const tag = options.multiline ? "textarea" : "input";
        const inputType = options.type || "text";
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const valueType = options.valueType || "string";
        const inputValue = value === void 0 || value === null ? "" : String(value);
        if (tag === "textarea") {
          return `
        <label class="editor-field ${options.fullWidth !== false ? "editor-field--full" : ""}">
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
            <span class="editor-color-swatch" style="--editor-swatch:${escapeHtml(currentValue)};"></span>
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
      <label class="editor-field${renderOptions.fullWidth ? " editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <select data-field="${escapeHtml(field)}">
          ${options.map((option) => `
              <option value="${escapeHtml(String(option.value))}" ${String(value) === String(option.value) ? "selected" : ""}>
                ${escapeHtml(this._editorLabel(option.label))}
              </option>
            `).join("")}
        </select>
      </label>
    `;
      }
      _renderEntityField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="entity-picker"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          data-placeholder="${escapeHtml(options.placeholder || "")}"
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
      _mountEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "entity";
        const nextValue = host.dataset.value || "";
        const placeholder = host.dataset.placeholder || "";
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, { includeDomains: ["climate"] });
          Object.assign(control, { allowCustomEntity: true });
          Object.assign(control, { entityFilter: (stateObj) => String(stateObj?.entity_id || "").startsWith("climate.") });
          if (placeholder) {
            control.setAttribute("placeholder", placeholder);
          }
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: {
            entity: {
              domain: "climate"
            }
          } });
        } else {
          control = document.createElement("select");
          const emptyOption = document.createElement("option");
          emptyOption.value = "";
          emptyOption.textContent = placeholder || this._editorLabel("ed.person.select_entity");
          control.appendChild(emptyOption);
          this._getClimateEntityOptions().forEach((option) => {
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
          Object.assign(control, { hass: this._hass });
        }
        if ("value" in control) {
          Object.assign(control, { value: nextValue });
        }
        if (control.tagName !== "SELECT") {
          control.addEventListener("value-changed", this._onShadowValueChanged);
        }
        host.replaceChildren(control);
      }
      _mountIconPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "icon";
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
          control = document.createElement("input");
          Object.assign(control, { type: "text" });
          Object.assign(control, { placeholder });
          control.addEventListener("input", this._onShadowInput);
          control.addEventListener("change", this._onShadowInput);
        }
        control.dataset.field = field;
        control.dataset.value = nextValue;
        if ("hass" in control) {
          Object.assign(control, { hass: this._hass });
        }
        if ("value" in control) {
          Object.assign(control, { value: nextValue });
        }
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
        const hapticStyle = config.haptics?.style || "medium";
        const tapAction = config.tap_action || "more-info";
        const holdAction = config.hold_action || "more-info";
        const doubleTapAction = config.double_tap_action || "none";
        this.shadowRoot.innerHTML = `
      <style>
        ${editor_radius_default}
        ${editor_section_action_default}
        ${EDITOR_TOGGLE_STYLES}
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.entity.general_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.climate.general_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderEntityField("ed.climate.climate_entity", "entity", config.entity, {
          placeholder: "climate.salon",
          fullWidth: true
        })}
            ${this._renderSelectField("ed.entity.layout", "layout", config.layout || "circular", [
          { value: "compact", label: "ed.shared.layout_compact" },
          { value: "circular", label: "ed.shared.layout_circular" }
        ])}
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: "Salon",
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:thermostat",
          fullWidth: true
        })}
            ${this._renderCheckboxField("ed.entity.show_entity_picture", "show_entity_picture", config.show_entity_picture === true)}
            ${this._renderTextField("ed.entity.entity_picture", "entity_picture", config.entity_picture, {
          placeholder: "/local/climate.png",
          fullWidth: true
        })}
          </div>
        </section>

        <section class="editor-section">
          ${window.NodaliaUtils.renderEditorCollapsibleSectionHeaderHtml({
          escapeHtml,
          editorLabel: (key) => this._editorLabel(key),
          titleKey: "ed.light.tap_actions_section_title",
          hintKey: "ed.light.tap_actions_section_hint",
          toggleId: "tap_actions",
          expanded: this._showTapActionsSection === true
        })}
          ${this._showTapActionsSection ? `
          <div class="editor-grid editor-grid--stacked">
            ${this._renderSelectField(
          "ed.climate.tap_action",
          "tap_action",
          tapAction,
          [
            { value: "more-info", label: "ed.climate.tap_more_info" },
            { value: "none", label: "ed.climate.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.climate.hold_action",
          "hold_action",
          holdAction,
          [
            { value: "more-info", label: "ed.climate.tap_more_info" },
            { value: "none", label: "ed.climate.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.climate.double_tap_action",
          "double_tap_action",
          doubleTapAction,
          [
            { value: "none", label: "ed.climate.tap_none" },
            { value: "more-info", label: "ed.climate.tap_more_info" }
          ],
          { fullWidth: true }
        )}
          </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.climate.display_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.climate.display_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField(
          "ed.climate.main_temperature",
          "display.main_temperature",
          config.display?.main_temperature === "current" ? "current" : "target",
          [
            { value: "target", label: "ed.climate.main_temperature_target" },
            { value: "current", label: "ed.climate.main_temperature_current" }
          ]
        )}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.visibility_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.climate.visibility_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.climate.chip_state", "show_state_chip", config.show_state_chip !== false)}
            ${this._renderCheckboxField("ed.climate.chip_current_temp", "show_current_temperature_chip", config.show_current_temperature_chip !== false)}
            ${this._renderCheckboxField("ed.climate.chip_humidity", "show_humidity_chip", config.show_humidity_chip !== false)}
            ${this._renderCheckboxField("ed.climate.mode_buttons", "show_mode_buttons", config.show_mode_buttons !== false)}
            ${this._renderCheckboxField("ed.climate.step_controls", "show_step_controls", config.show_step_controls !== false)}
            ${this._renderCheckboxField("ed.climate.schedule_button", "show_schedule_button", config.show_schedule_button !== false)}
            ${this._renderCheckboxField("ed.media_player.show_unavailable_badge", "show_unavailable_badge", config.show_unavailable_badge !== false)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.climate.schedule_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(
          climateEditorEngineSchedulesActive(this) ? this._editorLabel("ed.engine.climate_managed_hint") : this._editorLabel("ed.climate.schedule_section_hint")
        )}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${renderClimateEditorScheduleSectionHtml(this, config)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.climate.haptics_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.entity.enable_haptics", "haptics.enabled", config.haptics.enabled === true)}
            ${this._renderCheckboxField("ed.entity.fallback_vibrate", "haptics.fallback_vibrate", config.haptics.fallback_vibrate === true)}
            ${this._renderCheckboxField("ed.haptics.dial_temperature", "haptics.scrolls.temperature_dial", config.haptics.scrolls?.temperature_dial !== false)}
            ${this._renderSelectField(
          "ed.entity.haptic_style",
          "haptics.style",
          hapticStyle,
          [
            { value: "selection", label: "ed.person.haptic_selection" },
            { value: "light", label: "ed.person.haptic_light" },
            { value: "medium", label: "ed.person.haptic_medium" },
            { value: "heavy", label: "ed.person.haptic_heavy" },
            { value: "success", label: "ed.person.haptic_success" },
            { value: "warning", label: "ed.person.haptic_warning" },
            { value: "failure", label: "ed.person.haptic_failure" }
          ]
        )}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.climate.animations_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.climate.animations_hint"))}</div>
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
                  ${this._renderCheckboxField("ed.vacuum.enable_animations", "animations.enabled", config.animations.enabled !== false)}
                  ${this._renderTextField("ed.climate.dial_ms", "animations.dial_duration", config.animations.dial_duration, {
          type: "number",
          valueType: "number"
        })}
                  ${this._renderTextField("ed.climate.button_bounce_ms", "animations.button_bounce_duration", config.animations.button_bounce_duration, {
          type: "number",
          valueType: "number"
        })}
                  ${this._renderTextField("ed.climate.content_entrance_ms", "animations.content_duration", config.animations.content_duration, {
          type: "number",
          valueType: "number"
        })}
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.climate.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.climate.styles_hint_main"))}</div>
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
                  ${this._renderColorField("ed.person.style_card_bg", "styles.card.background", config.styles.card.background)}
                  ${this._renderTextField("ed.person.style_card_border", "styles.card.border", config.styles.card.border)}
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
                  ${this._renderTextField("ed.person.style_card_shadow", "styles.card.box_shadow", config.styles.card.box_shadow)}
                  ${this._renderTextField("ed.person.style_card_padding", "styles.card.padding", config.styles.card.padding)}
                  ${this._renderTextField("ed.person.style_card_gap", "styles.card.gap", config.styles.card.gap)}
                  ${this._renderTextField("ed.climate.bubble_size", "styles.icon.size", config.styles.icon.size)}
                  ${this._renderColorField("ed.climate.bubble_bg", "styles.icon.background", config.styles.icon.background, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"
        })}
                  ${this._renderColorField("ed.climate.icon_on", "styles.icon.on_color", config.styles.icon.on_color, {
          fallbackValue: "var(--primary-text-color)"
        })}
                  ${this._renderColorField("ed.climate.icon_off", "styles.icon.off_color", config.styles.icon.off_color, {
          fallbackValue: "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))"
        })}
                  ${this._renderTextField("ed.climate.title_size", "styles.title_size", config.styles.title_size)}
                  ${this._renderTextField("ed.climate.current_temp_size", "styles.current_size", config.styles.current_size)}
                  ${this._renderTextField("ed.climate.target_size", "styles.target_size", config.styles.target_size)}
                  ${this._renderTextField("ed.climate.chip_height", "styles.chip_height", config.styles.chip_height)}
                  ${this._renderTextField("ed.climate.chip_text", "styles.chip_font_size", config.styles.chip_font_size)}
                  ${this._renderTextField("ed.climate.chip_padding", "styles.chip_padding", config.styles.chip_padding)}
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
                  ${this._renderTextField("ed.climate.dial_size", "styles.dial.size", config.styles.dial.size)}
                  ${this._renderTextField("ed.climate.dial_max_size", "styles.dial.max_size", config.styles.dial.max_size)}
                  ${this._renderTextField("ed.climate.dial_stroke", "styles.dial.stroke", config.styles.dial.stroke)}
                  ${this._renderTextField("ed.climate.thumb_size", "styles.dial.thumb_size", config.styles.dial.thumb_size)}
                  ${this._renderColorField("ed.climate.dial_background", "styles.dial.background", config.styles.dial.background, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 2%, transparent)"
        })}
                  ${this._renderColorField("ed.climate.track_dial", "styles.dial.track_color", config.styles.dial.track_color, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 24%, var(--ha-card-background))"
        })}
                  ${this._renderColorField("ed.climate.color_heat", "styles.dial.heat_color", config.styles.dial.heat_color, {
          fallbackValue: "#f59f42"
        })}
                  ${this._renderColorField("ed.climate.color_cool", "styles.dial.cool_color", config.styles.dial.cool_color, {
          fallbackValue: "#71c0ff"
        })}
                  ${this._renderColorField("ed.climate.color_dry", "styles.dial.dry_color", config.styles.dial.dry_color, {
          fallbackValue: "#7fd0c8"
        })}
                  ${this._renderColorField("ed.climate.color_auto", "styles.dial.auto_color", config.styles.dial.auto_color, {
          fallbackValue: "#c5a66f"
        })}
                  ${this._renderColorField("ed.climate.color_fan", "styles.dial.fan_color", config.styles.dial.fan_color, {
          fallbackValue: "#83d39c"
        })}
                  ${this._renderColorField("ed.climate.color_off", "styles.dial.off_color", config.styles.dial.off_color, {
          fallbackValue: "rgba(255, 255, 255, 0.28)"
        })}
                  ${this._renderTextField("ed.climate.mode_button_size", "styles.control.size", config.styles.control.size)}
                  ${this._renderColorField("ed.entity.style_accent_bg", "styles.control.accent_background", config.styles.control.accent_background, {
          fallbackValue: "rgba(113, 192, 255, 0.18)"
        })}
                  ${this._renderColorField("ed.entity.style_accent_color", "styles.control.accent_color", config.styles.control.accent_color, {
          fallbackValue: "var(--primary-text-color)"
        })}
                  ${this._renderTextField("ed.climate.step_button_size", "styles.step_control.size", config.styles.step_control.size)}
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
    _lazyNodaliaClimateCardEditor = NodaliaClimateCardEditor;
    return NodaliaClimateCardEditor;
  }

  // src/cards/climate/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaClimateCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaClimateCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Climate Card",
    description: "Tarjeta de clima con dial circular, modos HVAC y control rapido de temperatura.",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig,
    parseScheduleClockMinutes,
    encodeSetpointScheduleStorageState,
    decodeSetpointScheduleStorageState,
    isSetpointScheduleStorageStateWithinLimit
  };
  window.__NODALIA_CLIMATE__ = publicApi;
})();
