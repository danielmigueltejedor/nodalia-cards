import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function createSandbox(extra = {}) {
  const pushed = [];
  const dispatched = [];
  const windowObj = {
    location: { origin: "https://ha.local", href: "https://ha.local/lovelace/0", protocol: "https:" },
    history: {
      pushState(_state, _title, url) {
        pushed.push(url);
      },
    },
    dispatchEvent(event) {
      dispatched.push(event);
      return true;
    },
    customCards: [],
    btoa: str => Buffer.from(str, "binary").toString("base64"),
    ...extra,
  };
  const sandbox = {
    window: windowObj,
    globalThis: windowObj,
    self: windowObj,
    console,
    URL,
    TextEncoder,
    Intl,
    CustomEvent: class CustomEvent {
      constructor(type, init = {}) {
        this.type = type;
        this.detail = init.detail;
      }
    },
    Event: class Event {
      constructor(type) {
        this.type = type;
      }
    },
    ResizeObserver: class ResizeObserver {
      observe() {}
      disconnect() {}
    },
    HTMLElement: class HTMLElement {
      attachShadow() {
        return { innerHTML: "", addEventListener() {}, removeEventListener() {}, querySelector() { return null; } };
      }
      addEventListener() {}
      removeEventListener() {}
    },
    customElements: {
      _map: new Map(),
      get(name) {
        return this._map.get(name);
      },
      define(name, ctor) {
        this._map.set(name, ctor);
      },
    },
  };
  windowObj.window = windowObj;
  windowObj.HTMLElement = sandbox.HTMLElement;
  windowObj.customElements = sandbox.customElements;
  windowObj.CustomEvent = sandbox.CustomEvent;
  windowObj.Event = sandbox.Event;
  windowObj.ResizeObserver = sandbox.ResizeObserver;
  return { sandbox, pushed, dispatched };
}

function runArtifact(sandbox, filename) {
  const code = fs.readFileSync(path.join(root, filename), "utf8");
  vm.runInNewContext(code, sandbox, { filename });
}

async function importTsModule(relPath) {
  const result = await build({
    entryPoints: [path.join(root, relPath)],
    bundle: true,
    write: false,
    format: "esm",
    platform: "neutral",
  });
  const code = result.outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code, "utf8").toString("base64")}`);
}

test("NodaliaUtils security hardening: sanitizeCssValue, sanitizeActionUrl, deepEqual, webhook, and hydration", async () => {
  const { sandbox } = createSandbox();
  runArtifact(sandbox, "nodalia-utils.js");
  const utils = sandbox.window.NodaliaUtils;

  // CSS injection / exfiltration defenses
  assert.equal(utils.sanitizeCssValue("url(https://attacker.example/leak)", "none"), "none");
  assert.equal(utils.sanitizeCssValue("URL(https://attacker.example/leak)", "none"), "none");
  assert.equal(utils.sanitizeCssValue("expression(alert(1))", "none"), "none");
  assert.equal(utils.sanitizeCssValue("@import https://attacker.example/a.css", "none"), "none");
  assert.equal(utils.sanitizeCssValue("red\\3b color:blue", "fallback"), "fallback");
  // Valid CSS values still accepted
  assert.equal(
    utils.sanitizeCssValue("color-mix(in srgb, var(--primary-color) 20%, transparent)", "none"),
    "color-mix(in srgb, var(--primary-color) 20%, transparent)",
  );
  assert.equal(utils.sanitizeCssValue("var(--ha-card-background, #112233)", "none"), "var(--ha-card-background, #112233)");

  // URL sanitization rejects backslash protocol-relative bypass and control characters
  assert.equal(utils.sanitizeActionUrl("/\\evil.example/phish", { allowRelative: true }), "");
  assert.equal(utils.sanitizeActionUrl("//evil.example/phish", { allowRelative: true }), "");
  assert.equal(utils.sanitizeActionUrl("\\evil.example/phish", { allowRelative: true }), "");
  assert.equal(utils.sanitizeActionUrl("/lovelace/0\r\nX-Test: 1", { allowRelative: true }), "");
  assert.equal(utils.sanitizeActionUrl("#section\u0000bad", { allowHash: true }), "");
  assert.equal(utils.sanitizeActionUrl("/lovelace/home", { allowRelative: true }), "/lovelace/home");
  assert.equal(utils.sanitizeActionUrl("https://example.com/ok", { allowRelative: true }), "https://example.com/ok");

  // deepEqual checks key ownership on undefined properties
  assert.equal(utils.deepEqual({ x: undefined }, { y: undefined }), false);
  assert.equal(utils.deepEqual({ x: undefined }, { x: undefined }), true);

  // Malformed webhook percent-encoding does not throw URIError
  assert.equal(await utils.postHomeAssistantWebhook("/api/webhook/bad%ZZid", { ok: true }, null), false);

  // O(1) state hydration check via entity guard
  assert.equal(utils.renderLovelaceEntityGuardCardHtml({ connected: true, states: {} }, "sensor.missing"), null);
  assert.match(
    utils.renderLovelaceEntityGuardCardHtml({ connected: true, states: { "sensor.a": { state: "1" } } }, "sensor.missing") || "",
    /Entity not found/,
  );
  assert.equal(utils.renderLovelaceEntityGuardCardHtml({ connected: false, states: { "sensor.a": { state: "1" } } }, "sensor.missing"), null);
});

test("camera-stream-model sanitizeIframeUrl rejects backslash bypass, control chars, and empty hosts", () => {
  const { sandbox } = createSandbox();
  runArtifact(sandbox, "nodalia-camera-stream-model.js");
  const model = sandbox.window.NodaliaCameraStreamModel;
  assert.equal(model.sanitizeIframeUrl("/\\evil.example/stream"), "");
  assert.equal(model.sanitizeIframeUrl("/api/stream\r\nfoo"), "");
  assert.equal(model.sanitizeIframeUrl("https://"), "");
  assert.equal(model.sanitizeIframeUrl("javascript:alert(1)"), "");
  assert.equal(model.sanitizeIframeUrl("/api/frigate/main/mse"), "/api/frigate/main/mse");
  assert.equal(model.sanitizeIframeUrl("https://cam.local/stream.html"), "https://cam.local/stream.html");
});

test("encodeCssUrl prevents style breakout and static-color-cache skips theme variables", async () => {
  const { encodeCssUrl } = await importTsModule("src/shared/css-url.ts");
  assert.equal(
    encodeCssUrl("https://example.com/a.jpg');background:red;//"),
    "https://example.com/a.jpg%27%29;background:red;//",
  );
  assert.equal(encodeCssUrl("https://example.com/a\"b\\c(d).png"), "https://example.com/a%22b%5Cc%28d%29.png");
  assert.equal(encodeCssUrl("https://example.com/normal-image.jpg?v=1"), "https://example.com/normal-image.jpg?v=1");

  const { isStaticCssColor, getCachedStaticColor, setCachedStaticColor } = await importTsModule("src/shared/static-color-cache.ts");
  assert.equal(isStaticCssColor("#ff0000"), true);
  assert.equal(isStaticCssColor("rgb(10, 20, 30)"), true);
  assert.equal(isStaticCssColor("var(--primary-color)"), false);
  assert.equal(isStaticCssColor("currentColor"), false);
  assert.equal(isStaticCssColor("light-dark(black, white)"), false);
  assert.equal(isStaticCssColor("inherit"), false);
  setCachedStaticColor("#123456", "rgb(18, 52, 86)");
  assert.equal(getCachedStaticColor("#123456"), "rgb(18, 52, 86)");
  setCachedStaticColor("var(--primary-color)", "rgb(0, 0, 0)");
  assert.equal(getCachedStaticColor("var(--primary-color)"), undefined);
});

test("navigation-card and power-flow-card _navigate reject cross-origin and protocol-relative paths", () => {
  const { sandbox, pushed } = createSandbox();
  runArtifact(sandbox, "nodalia-utils.js");
  runArtifact(sandbox, "nodalia-i18n.js");
  runArtifact(sandbox, "nodalia-navigation-bar.js");
  runArtifact(sandbox, "nodalia-power-flow-card.js");

  const NavCard = sandbox.customElements.get("nodalia-navigation-bar");
  const FlowCard = sandbox.customElements.get("nodalia-power-flow-card");
  const nav = new NavCard();
  const flow = new FlowCard();

  nav._navigate("https://evil.example/phish");
  nav._navigate("//evil.example/phish");
  nav._navigate("/\\evil.example/phish");
  flow._navigate("https://evil.example/phish");
  flow._navigate("//evil.example/phish");
  flow._navigate("javascript:alert(1)");
  assert.deepEqual(pushed, []);

  nav._navigate("/lovelace/home");
  flow._navigate("/energy");
  assert.deepEqual(pushed, ["/lovelace/home", "/energy"]);
});

test("news-helpers escapes single quotes and rejects protocol-relative and control-char URLs", async () => {
  const { sandbox } = createSandbox();
  runArtifact(sandbox, "nodalia-utils.js");
  const result = await build({
    entryPoints: [path.join(root, "src/cards/news/news-helpers.ts")],
    bundle: true,
    write: false,
    format: "iife",
    globalName: "__newsHelpers",
    platform: "browser",
  });
  vm.runInNewContext(result.outputFiles[0].text, sandbox, { filename: "news-helpers.ts" });
  const { escapeHtml, isSafeHttpUrl, sanitizeImageUrl, getNewsSourceHealth } = sandbox.__newsHelpers;
  assert.equal(escapeHtml("a'b\"<c>&"), "a&#39;b&quot;&lt;c&gt;&amp;");
  assert.equal(isSafeHttpUrl("//evil.example/a.png"), false);
  assert.equal(isSafeHttpUrl("/\\evil.example/a.png"), false);
  assert.equal(isSafeHttpUrl("https://example.com/a\r\nb"), false);
  assert.equal(isSafeHttpUrl("https://example.com/news"), true);
  assert.equal(sanitizeImageUrl("https://example.com/a\"b.jpg"), "https://example.com/a%22b.jpg");
  assert.equal(sanitizeImageUrl("javascript:alert(1)"), "");
  assert.deepEqual(
    { ...getNewsSourceHealth({ connected: true, states: {} }, { sources: [{ entity: "sensor.feed" }] }) },
    { hasSources: true, unavailable: false, loading: true },
  );
  assert.deepEqual(
    { ...getNewsSourceHealth({ connected: true, states: { "sensor.other": { state: "ok" } } }, { sources: [{ entity: "sensor.feed" }] }) },
    { hasSources: true, unavailable: true, loading: false },
  );
  // Cached Intl formatter path for older dates (> 14 days)
  const oldTs = Date.now() - 20 * 24 * 60 * 60 * 1000;
  assert.ok(sandbox.__newsHelpers.formatRelativePublished(oldTs, (_k, fallback) => fallback, "en").length > 0);
  assert.equal(sandbox.__newsHelpers.formatRelativePublished(Number.NaN, (_k, fallback) => fallback, "en"), "");
});

test("Pass 2: all card CSS sanitizers block @import, backslash escapes, url(), expression(), and control chars", async () => {
  const { sandbox } = createSandbox();
  runArtifact(sandbox, "nodalia-utils.js");
  runArtifact(sandbox, "nodalia-notifications-mobile-policy.js");
  async function loadHelper(relPath, globalName) {
    const result = await build({
      entryPoints: [path.join(root, relPath)],
      bundle: true,
      write: false,
      format: "iife",
      globalName,
      platform: "browser",
    });
    vm.runInNewContext(result.outputFiles[0].text, sandbox, { filename: relPath });
    return sandbox[globalName];
  }

  const calendar = await loadHelper("src/cards/calendar/calendar-helpers.ts", "__calendarHelpers");
  const navigation = await loadHelper("src/cards/navigation/navigation-helpers.ts", "__navigationHelpers");
  const notifications = await loadHelper("src/cards/notifications/notifications-helpers.ts", "__notificationsHelpers");
  const scenes = await loadHelper("src/cards/scenes/scenes-helpers.ts", "__scenesHelpers");
  const gauge = await loadHelper("src/cards/circular-gauge/circular-gauge-helpers.ts", "__gaugeHelpers");
  const advVacuum = await loadHelper("src/cards/advance-vacuum/advance-vacuum-helpers.ts", "__advVacuumHelpers");

  const payloads = [
    "@import https://evil.example/a.css",
    "red\\3b color:blue",
    "url(https://evil.example/leak)",
    "URL(https://evil.example/leak)",
    "expression(alert(1))",
    "red\u0000blue",
  ];

  for (const payload of payloads) {
    assert.equal(calendar.sanitizeCssRuntimeValue(payload), "", `calendar rejected ${payload}`);
    assert.equal(navigation.sanitizeCssRuntimeValue(payload), "", `navigation rejected ${payload}`);
    assert.equal(notifications.sanitizeCssRuntimeValue(payload, "fallback"), "fallback", `notifications rejected ${payload}`);
    assert.equal(scenes.sanitizeCssValue(payload, "fallback"), "fallback", `scenes rejected ${payload}`);
    assert.equal(gauge.sanitizeCssValue(payload, "fallback"), "fallback", `gauge rejected ${payload}`);
    assert.equal(advVacuum.sanitizeCssValue(payload, "fallback"), "fallback", `advVacuum rejected ${payload}`);
  }

  // Untrusted external calendar event description metadata must not inject @import or escapes
  assert.equal(calendar.extractNodaliaEventColor('<!-- nodalia:event color="@import https://evil.example/x.css" -->'), "");
  assert.equal(calendar.extractNodaliaEventColor('<!-- nodalia:event color="red\\3b color:blue" -->'), "");
  assert.equal(calendar.extractNodaliaEventColor('<!-- nodalia:event color="#71c0ff" -->'), "#71c0ff");

  // advance-vacuum keeps balanced delimiter verification
  assert.equal(advVacuum.sanitizeCssValue("calc(100% - 10px)", "fallback"), "calc(100% - 10px)");
  assert.equal(advVacuum.sanitizeCssValue("calc(100% - 10px", "fallback"), "fallback");
});

test("Pass 2: entity, vacuum, and advance-vacuum navigation methods block external and javascript URLs", () => {
  const { sandbox, pushed } = createSandbox();
  runArtifact(sandbox, "nodalia-utils.js");
  runArtifact(sandbox, "nodalia-i18n.js");
  runArtifact(sandbox, "nodalia-entity-card.js");
  runArtifact(sandbox, "nodalia-vacuum-card.js");
  runArtifact(sandbox, "nodalia-advance-vacuum-card.js");

  const entity = new (sandbox.customElements.get("nodalia-entity-card"))();
  const vacuum = new (sandbox.customElements.get("nodalia-vacuum-card"))();
  const advVacuum = new (sandbox.customElements.get("nodalia-advance-vacuum-card"))();

  const hassNavCalls = [];
  const mockHass = { navigate: p => hassNavCalls.push(p) };
  entity._hass = mockHass;
  vacuum._hass = mockHass;
  advVacuum._hass = mockHass;

  for (const bad of ["javascript:alert(1)", "https://evil.example/phish", "//evil.example/phish", "/\\evil.example/phish"]) {
    entity._navigateToPath(bad);
    vacuum._navigate(bad);
    advVacuum._navigate(bad);
  }
  assert.deepEqual(hassNavCalls, []);
  assert.deepEqual(pushed, []);

  entity._navigateToPath("/lovelace/living");
  vacuum._navigate("/lovelace/vacuum");
  advVacuum._navigate("#rooms");
  assert.deepEqual(hassNavCalls, ["/lovelace/living", "/lovelace/vacuum", "#rooms"]);
});

test("Pass 2: graph formatHoverTimestamp uses cached formatter and MediaPlayerArtworkController bounds recentByEntity", async () => {
  const { sandbox } = createSandbox();
  runArtifact(sandbox, "nodalia-utils.js");
  const graphResult = await build({
    entryPoints: [path.join(root, "src/cards/graph/graph-helpers.ts")],
    bundle: true,
    write: false,
    format: "iife",
    globalName: "__graphHelpers",
    platform: "browser",
  });
  vm.runInNewContext(graphResult.outputFiles[0].text, sandbox, { filename: "graph-helpers.ts" });
  assert.ok(sandbox.__graphHelpers.formatHoverTimestamp(Date.UTC(2026, 0, 15, 10, 30), "en-US").length > 0);
  assert.equal(sandbox.__graphHelpers.formatHoverTimestamp("not-a-date", "en-US"), "");

  const { MediaPlayerArtworkController } = await importTsModule("src/cards/media-player/media-player-artwork.ts");
  const controller = new MediaPlayerArtworkController();
  for (let i = 0; i < 40; i += 1) {
    controller.remember(`https://ha.local/cover-${i}.jpg`, 4, `media_player.room_${i}`);
  }
  // Oldest 8 entities evicted beyond 32-entry cap, newest retained
  assert.deepEqual(controller.recentFor("media_player.room_0"), []);
  assert.deepEqual(controller.recentFor("media_player.room_39"), ["https://ha.local/cover-39.jpg"]);
});
