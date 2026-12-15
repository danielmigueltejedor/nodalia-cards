const STATIC_COLOR_CACHE_LIMIT = 256;
const staticColorCache = new Map<string, string>();

/** Static CSS colors do not depend on theme custom properties or DOM inheritance. */
export function isStaticCssColor(rawValue: string): boolean {
  return !/\bvar\(|\bcurrentcolor\b|\blight-dark\(/i.test(rawValue)
    && !["inherit", "unset", "revert", "revert-layer"].includes(rawValue.toLowerCase());
}

export function getCachedStaticColor(rawValue: string): string | undefined {
  return isStaticCssColor(rawValue) ? staticColorCache.get(rawValue) : undefined;
}

export function setCachedStaticColor(rawValue: string, resolved: string): void {
  if (!isStaticCssColor(rawValue)) {
    return;
  }
  if (staticColorCache.size >= STATIC_COLOR_CACHE_LIMIT) {
    const oldest = staticColorCache.keys().next().value;
    if (oldest !== undefined) {
      staticColorCache.delete(oldest);
    }
  }
  staticColorCache.set(rawValue, resolved);
}
