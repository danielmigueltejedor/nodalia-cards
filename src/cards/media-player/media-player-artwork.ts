import type { HassEntity } from "../../core/types/home-assistant";
import { encodeCssUrl } from "../../shared/css-url";

import type { ArtworkPalette, MediaPlayerIdleArtworkConfig } from "./media-player-types";

const PALETTE_CACHE = new Map<string, ArtworkPalette>();
const PRELOAD_CACHE = new Map<string, Promise<boolean>>();
const PALETTE_REQUESTS = new Map<string, Promise<ArtworkPalette | null>>();
const ARTWORK_CACHE_LIMIT = 64;
function boundCache<T>(cache: Map<string, T>): void {
  while (cache.size > ARTWORK_CACHE_LIMIT) {
    const first = cache.keys().next().value;
    if (first === undefined) break;
    cache.delete(first);
  }
}

export function getArtworkVisuals(
  artwork: {
    mode?: string;
    blur?: number;
    dim?: number;
    saturation?: number;
    opacity?: number;
  } = {},
  albumCoverEnabled = true,
  isLightTheme = false,
): { filter: string; opacity: string; dim: number } {
  if (!albumCoverEnabled || artwork.mode === "off") {
    return { filter: "none", opacity: "0", dim: 0 };
  }
  const blur = artwork.mode === "blur"
    ? Math.max(18, Number(artwork.blur) || 18)
    : Math.max(0, Number(artwork.blur) || 0);
  const saturation = Number.isFinite(Number(artwork.saturation)) ? Number(artwork.saturation) : 1;
  const brightness = isLightTheme ? 0.92 : 1;
  const opacity = Number.isFinite(Number(artwork.opacity)) ? Number(artwork.opacity) : 1;
  const tone = `saturate(${saturation}) brightness(${brightness})`;
  return {
    filter: blur > 0 ? `blur(${blur}px) ${tone}` : tone,
    opacity: String(Math.min(1, Math.max(0.15, opacity))),
    dim: Math.min(0.85, Math.max(0, Number(artwork.dim) || 0)),
  };
}

/** Album art fills the card only when the cover toggle is on and mode is not "off". */
export function isAlbumCoverFillEnabled(config: {
  album_cover_background?: boolean;
  artwork?: { mode?: string };
} | null | undefined = {}): boolean {
  if (!config || config.album_cover_background === false) {
    return false;
  }
  return String(config.artwork?.mode || "").trim().toLowerCase() !== "off";
}

export function prefersReducedMotion(): boolean {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function rememberRecentArtwork(history: string[], url: string, maxItems = 8): string[] {
  const nextUrl = String(url || "").trim();
  const limit = Math.max(1, Math.min(24, Number(maxItems) || 8));
  const next = Array.isArray(history) ? history.filter(item => String(item || "").trim()) : [];
  if (!nextUrl) {
    return next.slice(0, limit);
  }
  if (next[0] === nextUrl) {
    return next.slice(0, limit);
  }
  return [nextUrl, ...next.filter(item => item !== nextUrl)].slice(0, limit);
}

export function extractArtworkPalette(image: CanvasImageSource): ArtworkPalette | null {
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
    const linear = (channel: number) => {
      const value = Math.round(channel / count) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    };
    const luminance = 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
    return {
      primary,
      foreground: luminance > 0.179 ? "dark" : "light",
    };
  } catch (_error) {
    return null;
  }
}

export function getCachedArtworkPalette(url: string): ArtworkPalette | null {
  return PALETTE_CACHE.get(url) || null;
}

export function setCachedArtworkPalette(url: string, palette: ArtworkPalette): void {
  PALETTE_CACHE.set(url, palette);
  boundCache(PALETTE_CACHE);
}

export function preloadArtworkUrl(url: string): Promise<boolean> {
  const nextUrl = String(url || "").trim();
  if (!nextUrl) {
    return Promise.resolve(false);
  }
  const cached = PRELOAD_CACHE.get(nextUrl);
  if (cached) {
    return cached;
  }
  const pending = new Promise<boolean>(resolve => {
    const image = new Image();
    image.decoding = "async";
    let settled = false;
    const timeout = window.setTimeout(() => { settle(false); image.src = ""; }, 4000);
    const settle = (loaded: boolean) => {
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
  // A timeout/error must not permanently poison this URL's future loads.
  void pending.then(loaded => { if (!loaded && PRELOAD_CACHE.get(nextUrl) === pending) PRELOAD_CACHE.delete(nextUrl); });
  return pending;
}

export function sampleArtworkPalette(url: string): Promise<ArtworkPalette | null> {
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

async function loadArtworkPalette(url: string): Promise<ArtworkPalette | null> {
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
    const loaded = await new Promise<boolean>(resolve => {
      // A stalled cover must never hold the player UI indefinitely.
      let settled = false;
      const timeout = setTimeout(() => { settle(false); image.src = ""; }, 4000);
      const settle = (success: boolean) => {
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

export interface ArtworkLayerHost {
  stage: HTMLElement;
  current: HTMLElement;
  incoming: HTMLElement;
}

export function resetArtworkLayers(host: ArtworkLayerHost | null | undefined): void {
  if (!host) {
    return;
  }
  host.current.style.backgroundImage = "";
  host.incoming.style.backgroundImage = "";
  host.incoming.style.transitionDuration = "";
  host.current.classList.remove("is-idle-animated");
  host.incoming.classList.remove("is-visible", "is-ready", "is-idle-animated");
}

export class MediaPlayerArtworkController {
  currentUrl = "";
  recent: string[] = [];
  palette: ArtworkPalette | null = null;
  activeEntity = "";
  private recentByEntity = new Map<string, string[]>();
  private transitionFrame=0;
  private transitionTimer=0;
  private slideshowTimer = 0;
  private slideshowIndex = 0;
  private generation = 0;
  private host: ArtworkLayerHost | null = null;
  private idleActive = false;

  private cancelTransition():void {
    if(this.transitionFrame) window.cancelAnimationFrame(this.transitionFrame);
    if(this.transitionTimer) window.clearTimeout(this.transitionTimer);
    this.transitionFrame=this.transitionTimer=0;
  }
  attach(host: ArtworkLayerHost): void {
    if(this.host && this.host.stage!==host.stage) {this.cancelTransition();this.generation+=1;}
    this.host = host;
  }

  detach(): void {
    this.cancelTransition();
    this.stopSlideshow();
    this.host = null;
    this.generation += 1;
  }

  getStage(): HTMLElement | null {
    return this.host?.stage || null;
  }

  recentFor(entityId = ""): string[] {
    const id = String(entityId || this.activeEntity || "").trim();
    if (!id) {
      return this.recent.slice();
    }
    return (this.recentByEntity.get(id) || []).slice();
  }

  remember(url: string, maxItems = 8, entityId = ""): void {
    const id = String(entityId || this.activeEntity || "").trim();
    this.activeEntity = id || this.activeEntity;
    const next = rememberRecentArtwork(id ? this.recentFor(id) : this.recent, url, maxItems);
    this.recent = next;
    if (id) {
      this.recentByEntity.delete(id);
      this.recentByEntity.set(id, next);
      while (this.recentByEntity.size > 32) {
        const oldest = this.recentByEntity.keys().next().value;
        if (oldest === undefined) break;
        this.recentByEntity.delete(oldest);
      }
    }
  }

  clear(): void {
    this.cancelTransition();
    this.generation += 1;
    this.currentUrl = "";
    this.stopSlideshow();
    resetArtworkLayers(this.host);
    this.host?.stage?.style.removeProperty("--nodalia-media-accent");
    this.palette = null;
  }

  stopSlideshow(): void {
    if (this.slideshowTimer) {
      window.clearInterval(this.slideshowTimer);
      this.slideshowTimer = 0;
    }
    this.idleActive = false;
    this.host?.current.classList.remove("is-idle-animated");
    this.host?.incoming.classList.remove("is-idle-animated");
  }

  async show(
    url: string,
    options: {
      crossfade?: boolean;
      duration?: number;
      idle?: boolean;
      animation?: string;
      connected?: boolean;
      entityId?: string;
    } = {},
  ): Promise<boolean> {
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
      host.incoming.classList.remove("is-visible","is-ready");
      host.incoming.style.backgroundImage="";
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
    this.transitionFrame=window.requestAnimationFrame(() => {
      this.transitionFrame=0;
      if(token===this.generation && host.stage===this.host?.stage) host.incoming.classList.add("is-ready");
    });

    this.transitionTimer=window.setTimeout(() => {
      if (token !== this.generation) {
        return;
      }
      this.transitionTimer=0;
      host.current.style.backgroundImage = host.incoming.style.backgroundImage;
      host.incoming.classList.remove("is-visible", "is-ready");
      host.incoming.style.backgroundImage = "";
      this.currentUrl = nextUrl;
      this.applyIdleAnimation(Boolean(options.idle), options.animation);
    }, duration);
    return true;
  }

  startSlideshow(
    config: MediaPlayerIdleArtworkConfig,
    onTick: (url: string) => void,
    entityId = "",
  ): void {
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
    const interval = Math.max(4, Number(config.interval) || 15) * 1000;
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

  private applyIdleAnimation(idle: boolean, animation?: string): void {
    const host = this.host;
    if (!host) {
      return;
    }
    const enabled = idle && animation === "subtle" && !prefersReducedMotion();
    host.current.classList.toggle("is-idle-animated", enabled);
  }
}

/** State timestamps also change on volume/progress updates; only artwork identity belongs here. */
export function artworkCacheToken(state: HassEntity | null | undefined): string {
  if (!state) return "";
  return [
    state.attributes.entity_picture || state.attributes.entity_picture_local,
    state.attributes.media_content_id,
    state.attributes.media_title,
    state.attributes.media_artist,
    state.attributes.media_album_name,
    state.attributes.app_name,
  ].map(value => String(value || "")).filter(Boolean).join("|");
}
