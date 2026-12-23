import type { HassEntity, HomeAssistant } from "../../core/types/home-assistant";
import { clamp, isObject } from "./camera-runtime";

export type CameraDetectorEventType =
  | "motion"
  | "person"
  | "vehicle"
  | "animal"
  | "package"
  | "doorbell"
  | "custom";

export interface CameraDetectorConfig {
  camera: string;
  entity: string;
  event_type: CameraDetectorEventType;
  label: string;
}

export interface CameraEventRecordingConfig {
  enabled: boolean;
  auto_record: boolean;
  duration: number;
  lookback: number;
  cooldown: number;
  max_clips: number;
  storage_path: string;
  media_source_dir: string;
}

export interface CameraClipRecord {
  id: string;
  camera: string;
  detectorEntity: string;
  eventType: CameraDetectorEventType;
  label: string;
  timestampMs: number;
  durationSec: number;
  filename: string;
  mediaContentId: string;
  thumbnailUrl: string;
  source: "recorded" | "media_source";
}

export const CAMERA_DETECTOR_EVENT_TYPES: readonly CameraDetectorEventType[] = [
  "motion",
  "person",
  "vehicle",
  "animal",
  "package",
  "doorbell",
  "custom",
];

const EVENT_TYPE_SET = new Set<string>(CAMERA_DETECTOR_EVENT_TYPES);

export const DEFAULT_EVENT_RECORDING: CameraEventRecordingConfig = {
  enabled: false,
  auto_record: true,
  duration: 20,
  lookback: 4,
  cooldown: 30,
  max_clips: 24,
  storage_path: "/media/nodalia_clips",
  media_source_dir: "media-source://media_source/local/nodalia_clips",
};

export interface CameraEventTypeMeta {
  type: CameraDetectorEventType;
  icon: string;
  color: string;
  fallbackLabel: string;
}

const EVENT_TYPE_META: Record<CameraDetectorEventType, CameraEventTypeMeta> = {
  motion: { type: "motion", icon: "mdi:motion-sensor", color: "#34d399", fallbackLabel: "Motion" },
  person: { type: "person", icon: "mdi:walk", color: "#60a5fa", fallbackLabel: "Person" },
  vehicle: { type: "vehicle", icon: "mdi:car", color: "#f59e0b", fallbackLabel: "Vehicle" },
  animal: { type: "animal", icon: "mdi:paw", color: "#a78bfa", fallbackLabel: "Animal" },
  package: { type: "package", icon: "mdi:package-variant-closed", color: "#fb7185", fallbackLabel: "Package" },
  doorbell: { type: "doorbell", icon: "mdi:doorbell-video", color: "#22d3ee", fallbackLabel: "Doorbell" },
  custom: { type: "custom", icon: "mdi:bell-ring-outline", color: "#94a3b8", fallbackLabel: "Event" },
};

export function getCameraEventTypeMeta(eventType: unknown): CameraEventTypeMeta {
  const key = String(eventType || "").trim().toLowerCase();
  if (EVENT_TYPE_SET.has(key)) {
    return EVENT_TYPE_META[key as CameraDetectorEventType];
  }
  return EVENT_TYPE_META.motion;
}

function hasUnsafePathChars(raw: string): boolean {
  if (raw.includes("..") || raw.includes("\\")) return true;
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (code < 32 || code === 127) return true;
  }
  return false;
}

export function sanitizeStoragePath(value: unknown): string {
  const raw = String(value ?? "").trim();
  if (!raw) return DEFAULT_EVENT_RECORDING.storage_path;
  if (hasUnsafePathChars(raw)) {
    return DEFAULT_EVENT_RECORDING.storage_path;
  }
  const cleaned = raw.replace(/\/+$/, "");
  return cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
}

export function sanitizeMediaSourceDir(value: unknown): string {
  const raw = String(value ?? "").trim();
  if (!raw) return DEFAULT_EVENT_RECORDING.media_source_dir;
  if (hasUnsafePathChars(raw)) {
    return DEFAULT_EVENT_RECORDING.media_source_dir;
  }
  if (!raw.startsWith("media-source://")) {
    return DEFAULT_EVENT_RECORDING.media_source_dir;
  }
  return raw.replace(/\/+$/, "");
}

export function normalizeEventRecording(rawValue: unknown): CameraEventRecordingConfig {
  const raw = isObject(rawValue) ? rawValue : {};
  const num = (value: unknown, fallback: number, min: number, max: number) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? Math.round(clamp(parsed, min, max)) : fallback;
  };
  return {
    enabled: raw.enabled === true,
    auto_record: raw.auto_record !== false,
    duration: num(raw.duration, DEFAULT_EVENT_RECORDING.duration, 5, 120),
    lookback: num(raw.lookback, DEFAULT_EVENT_RECORDING.lookback, 0, 30),
    cooldown: num(raw.cooldown, DEFAULT_EVENT_RECORDING.cooldown, 5, 300),
    max_clips: num(raw.max_clips, DEFAULT_EVENT_RECORDING.max_clips, 4, 100),
    storage_path: sanitizeStoragePath(raw.storage_path),
    media_source_dir: sanitizeMediaSourceDir(raw.media_source_dir),
  };
}

export function normalizeCameraDetectors(
  rawList: unknown,
  cameraIds: string[],
): CameraDetectorConfig[] {
  if (!Array.isArray(rawList)) return [];
  const defaultCamera = cameraIds[0] || "";
  const validCameras = new Set(cameraIds);
  const result: CameraDetectorConfig[] = [];
  for (const item of rawList) {
    if (!isObject(item)) continue;
    const entity = String(item.entity ?? "").trim();
    const rawCamera = String(item.camera ?? "").trim() || defaultCamera;
    const camera = validCameras.size && !validCameras.has(rawCamera) ? defaultCamera : rawCamera;
    const rawType = String(item.event_type ?? "motion").trim().toLowerCase();
    const event_type: CameraDetectorEventType = EVENT_TYPE_SET.has(rawType)
      ? (rawType as CameraDetectorEventType)
      : "motion";
    const label = String(item.label ?? "").trim();
    result.push({ camera, entity, event_type, label });
  }
  return result;
}

export function compactCameraDetectors(detectors: unknown): CameraDetectorConfig[] {
  if (!Array.isArray(detectors)) return [];
  return detectors
    .filter((item): item is Record<string, unknown> => isObject(item))
    .map(item => ({
      camera: String(item.camera ?? "").trim(),
      entity: String(item.entity ?? "").trim(),
      event_type: EVENT_TYPE_SET.has(String(item.event_type ?? "").trim().toLowerCase())
        ? (String(item.event_type).trim().toLowerCase() as CameraDetectorEventType)
        : "motion",
      label: String(item.label ?? "").trim(),
    }))
    .filter(item => Boolean(item.entity));
}

const ACTIVE_DETECTOR_STATES = new Set([
  "on",
  "detected",
  "true",
  "open",
  "ringing",
  "motion",
  "occupied",
  "active",
  "yes",
  "triggered",
]);

const INACTIVE_DETECTOR_STATES = new Set([
  "",
  "off",
  "clear",
  "false",
  "closed",
  "idle",
  "unavailable",
  "unknown",
  "none",
  "no",
  "0",
]);

export function isDetectorStateActive(stateObj: HassEntity | null | undefined): boolean {
  if (!stateObj) return false;
  const raw = String(stateObj.state ?? "").trim().toLowerCase();
  if (INACTIVE_DETECTOR_STATES.has(raw)) return false;
  if (ACTIVE_DETECTOR_STATES.has(raw)) return true;
  const numeric = Number(raw);
  if (Number.isFinite(numeric)) {
    return numeric > 0;
  }
  return false;
}

export function cameraEntitySlug(cameraEntityId: string): string {
  const base = String(cameraEntityId || "camera")
    .trim()
    .replace(/^camera\./i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return base || "camera";
}

function pad2(n: number): string {
  return String(Math.floor(Math.max(0, n))).padStart(2, "0");
}

export function formatClipTimestampToken(tsMs: number): string {
  const date = new Date(tsMs);
  return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}-${pad2(date.getHours())}${pad2(date.getMinutes())}${pad2(date.getSeconds())}`;
}

export function buildClipRecordTarget(
  cameraEntityId: string,
  eventType: CameraDetectorEventType,
  recording: CameraEventRecordingConfig,
  tsMs = Date.now(),
): { filename: string; mediaContentId: string; basename: string } {
  const slug = cameraEntitySlug(cameraEntityId);
  const stamp = formatClipTimestampToken(tsMs);
  const basename = `${slug}_${stamp}_${eventType}.mp4`;
  const storagePath = sanitizeStoragePath(recording.storage_path);
  const mediaSourceDir = sanitizeMediaSourceDir(recording.media_source_dir);
  return {
    basename,
    filename: `${storagePath}/${basename}`,
    mediaContentId: `${mediaSourceDir}/${basename}`,
  };
}

export function inferEventTypeFromText(text: string): CameraDetectorEventType {
  const key = String(text || "").toLowerCase();
  if (/\b(person|persona|human|face|people)\b/.test(key)) return "person";
  if (/\b(vehicle|car|coche|auto|truck|bus|bike|motorcycle)\b/.test(key)) return "vehicle";
  if (/\b(animal|pet|dog|cat|mascota|perro|gato)\b/.test(key)) return "animal";
  if (/\b(package|paquete|parcel|delivery)\b/.test(key)) return "package";
  if (/\b(doorbell|timbre|ring|chime)\b/.test(key)) return "doorbell";
  if (/\b(motion|movimiento|pir|movement)\b/.test(key)) return "motion";
  return "custom";
}

export function parseClipFilename(
  filename: string,
  fallbackCamera: string,
): { cameraSlug: string; timestampMs: number | null; eventType: CameraDetectorEventType } {
  const cleanName = String(filename || "").split("/").pop() || "";
  const match = cleanName.match(/^([a-z0-9_]+)_(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})_([a-z]+)\.(?:mp4|webm|mov)$/i);
  if (match) {
    const [, slug, y, m, d, hh, mm, ss, rawType] = match;
    const timestampMs = new Date(
      Number(y),
      Number(m) - 1,
      Number(d),
      Number(hh),
      Number(mm),
      Number(ss),
    ).getTime();
    const typeKey = String(rawType || "").toLowerCase();
    const eventType: CameraDetectorEventType = EVENT_TYPE_SET.has(typeKey)
      ? (typeKey as CameraDetectorEventType)
      : inferEventTypeFromText(cleanName);
    return {
      cameraSlug: String(slug || "").toLowerCase(),
      timestampMs: Number.isFinite(timestampMs) ? timestampMs : null,
      eventType,
    };
  }
  return {
    cameraSlug: cameraEntitySlug(fallbackCamera),
    timestampMs: null,
    eventType: inferEventTypeFromText(cleanName),
  };
}

const STORAGE_KEY = "nodalia_camera_clips_v1";

export function loadLocalCameraClips(cameraEntityId: string): CameraClipRecord[] {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!isObject(parsed)) return [];
    const list = parsed[cameraEntityId];
    if (!Array.isArray(list)) return [];
    return list
      .filter((item): item is Record<string, unknown> => isObject(item))
      .map(item => ({
        id: String(item.id || ""),
        camera: String(item.camera || cameraEntityId),
        detectorEntity: String(item.detectorEntity || ""),
        eventType: getCameraEventTypeMeta(item.eventType).type,
        label: String(item.label || ""),
        timestampMs: Number(item.timestampMs) || 0,
        durationSec: Number(item.durationSec) || DEFAULT_EVENT_RECORDING.duration,
        filename: String(item.filename || ""),
        mediaContentId: String(item.mediaContentId || ""),
        thumbnailUrl: String(item.thumbnailUrl || ""),
        source: item.source === "media_source" ? ("media_source" as const) : ("recorded" as const),
      }))
      .filter(clip => Boolean(clip.id) && clip.timestampMs > 0);
  } catch (_error) {
    return [];
  }
}

export function saveLocalCameraClip(clip: CameraClipRecord, maxClips = DEFAULT_EVENT_RECORDING.max_clips): CameraClipRecord[] {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [clip];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: Record<string, unknown> = raw && isObject(JSON.parse(raw)) ? (JSON.parse(raw) as Record<string, unknown>) : {};
    const existing = loadLocalCameraClips(clip.camera);
    const merged = mergeCameraClips([clip], existing, maxClips);
    parsed[clip.camera] = merged;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    return merged;
  } catch (_error) {
    return [clip];
  }
}

export function mergeCameraClips(
  primary: CameraClipRecord[],
  secondary: CameraClipRecord[],
  maxClips = DEFAULT_EVENT_RECORDING.max_clips,
): CameraClipRecord[] {
  const byKey = new Map<string, CameraClipRecord>();
  for (const clip of [...primary, ...secondary]) {
    if (!clip || !clip.id) continue;
    const dedupeKey = clip.mediaContentId || clip.id;
    const existing = byKey.get(dedupeKey);
    if (!existing) {
      byKey.set(dedupeKey, clip);
    } else {
      byKey.set(dedupeKey, {
        ...existing,
        thumbnailUrl: existing.thumbnailUrl || clip.thumbnailUrl,
        label: existing.label || clip.label,
        detectorEntity: existing.detectorEntity || clip.detectorEntity,
        durationSec: existing.durationSec || clip.durationSec,
      });
    }
  }
  return Array.from(byKey.values())
    .sort((a, b) => a.timestampMs - b.timestampMs)
    .slice(-Math.max(4, maxClips));
}

export async function browseCameraClipsFromHass(
  hass: HomeAssistant | null | undefined,
  cameraEntityId: string,
  recording: CameraEventRecordingConfig,
): Promise<CameraClipRecord[]> {
  if (typeof hass?.callWS !== "function") return [];
  const mediaSourceDir = sanitizeMediaSourceDir(recording.media_source_dir);
  const slug = cameraEntitySlug(cameraEntityId);
  try {
    const response = await hass.callWS({
      type: "media_source/browse_media",
      media_content_id: mediaSourceDir,
    });
    if (!isObject(response) || !Array.isArray(response.children)) {
      return [];
    }
    const clips: CameraClipRecord[] = [];
    for (const child of response.children) {
      if (!isObject(child)) continue;
      const mediaContentId = String(child.media_content_id || "").trim();
      const title = String(child.title || mediaContentId.split("/").pop() || "").trim();
      if (!mediaContentId || !/\.(mp4|webm|mov)$/i.test(title || mediaContentId)) continue;
      const parsed = parseClipFilename(title || mediaContentId, cameraEntityId);
      // Filter to this camera when filename contains a camera slug prefix.
      if (parsed.cameraSlug && parsed.cameraSlug !== slug && title.includes("_")) {
        continue;
      }
      clips.push({
        id: mediaContentId,
        camera: cameraEntityId,
        detectorEntity: "",
        eventType: parsed.eventType,
        label: "",
        timestampMs: parsed.timestampMs ?? Date.now(),
        durationSec: recording.duration,
        filename: title,
        mediaContentId,
        thumbnailUrl: typeof child.thumbnail === "string" ? child.thumbnail : "",
        source: "media_source",
      });
    }
    return clips.sort((a, b) => a.timestampMs - b.timestampMs).slice(-recording.max_clips);
  } catch (_error) {
    return [];
  }
}

export async function resolveCameraClipUrl(
  hass: HomeAssistant | null | undefined,
  mediaContentId: string,
): Promise<string> {
  const id = String(mediaContentId || "").trim();
  if (!id) return "";
  if (/^(?:https?:|blob:|\/)/i.test(id)) return id;
  if (typeof hass?.callWS !== "function") return "";
  try {
    const response = await hass.callWS({
      type: "media_source/resolve_media",
      media_content_id: id,
    });
    const url = isObject(response) ? String(response.url || "").trim() : "";
    if (!url) return "";
    if (typeof hass.hassUrl === "function" && url.startsWith("/")) {
      return hass.hassUrl(url);
    }
    return url;
  } catch (_error) {
    return "";
  }
}
