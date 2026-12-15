const CSS_URL_UNSAFE_CHARS = new Set(["\"", "'", "(", ")", "\\"]);

/**
 * Encode characters that could break out of a CSS `url('...')` or `url("...")` literal
 * even after HTML entity decoding inside a `style="..."` attribute.
 */
export function encodeCssUrl(rawUrl: unknown): string {
  const value = String(rawUrl ?? "").trim();
  if (!value) {
    return "";
  }
  let encoded = "";
  for (let index = 0; index < value.length; index += 1) {
    const char = value[index] ?? "";
    const code = value.charCodeAt(index);
    if (code <= 0x20 || code === 0x7f || CSS_URL_UNSAFE_CHARS.has(char)) {
      encoded += `%${code.toString(16).toUpperCase().padStart(2, "0")}`;
    } else {
      encoded += char;
    }
  }
  return encoded;
}
