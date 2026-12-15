const UNSAFE_CSS_CHAR_RE = /[<>;"'{}\\]/;
const UNSAFE_CSS_FUNCTION_RE = /(?:^|[^a-z-])(?:url|expression)\s*\(/i;
const UNSAFE_CSS_IMPORT_RE = /@import\b/i;

function hasControlChar(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code < 32 || code === 127) {
      return true;
    }
  }
  return false;
}

export function hasBalancedCssDelimiters(raw: string): boolean {
  const delimiters: string[] = [];
  for (let index = 0; index < raw.length; index += 1) {
    const character = raw[index];
    if (character === "(" || character === "[") {
      delimiters.push(character);
    } else if (character === ")" || character === "]") {
      if (delimiters.pop() !== (character === ")" ? "(" : "[")) {
        return false;
      }
    }
  }
  return delimiters.length === 0;
}

export function isUnsafeCssValue(raw: string): boolean {
  return (
    hasControlChar(raw)
    || UNSAFE_CSS_CHAR_RE.test(raw)
    || raw.includes("/*")
    || raw.includes("*/")
    || UNSAFE_CSS_FUNCTION_RE.test(raw)
    || UNSAFE_CSS_IMPORT_RE.test(raw)
  );
}

export function sanitizeCssText(value: unknown, fallback = ""): string {
  // Multi-line YAML (> or |) yields line breaks; in CSS they are plain whitespace.
  const raw = String(value ?? "").replace(/[\t\n\f\r]+/g, " ").trim();
  const safeFallback = String(fallback ?? "").trim();
  if (!raw || isUnsafeCssValue(raw)) {
    return safeFallback;
  }
  return raw;
}

export function sanitizeCssRuntimeText<T>(value: unknown, fallback: T): string | T {
  const raw = String(value ?? "").trim();
  if (!raw || isUnsafeCssValue(raw)) {
    return fallback;
  }
  return raw;
}
