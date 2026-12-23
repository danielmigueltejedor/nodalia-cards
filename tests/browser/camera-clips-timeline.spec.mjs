import { expect, test } from "@playwright/test";

test("Camera visual editor configures detection sensors and recording settings", async ({ page }) => {
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => customElements.get("nodalia-camera-card"));
  await page.evaluate(async () => {
    const editor = await customElements.get("nodalia-camera-card").getConfigElement();
    editor.hass = window.makeHass({
      "camera.entrada": { state: "streaming", attributes: { friendly_name: "Entrada" } },
      "binary_sensor.entrada_persona": { state: "off", attributes: { friendly_name: "Persona entrada" } },
    });
    editor.setConfig({ entity: "camera.entrada", cameras: ["camera.entrada"] });
    document.querySelector("#fixture").append(editor);
    window.camEditor = editor;
    window.camEditorConfigs = [];
    editor.addEventListener("config-changed", e => window.camEditorConfigs.push(e.detail.config));
  });

  const editor = page.locator("nodalia-camera-card-editor");
  await editor.locator('[data-editor-action="add-camera-detector"]').click();
  await expect(editor.locator('ha-entity-picker[data-field="camera_detectors.0.entity"]')).toHaveCount(1);

  await page.evaluate(() => {
    const picker = window.camEditor.shadowRoot.querySelector('ha-entity-picker[data-field="camera_detectors.0.entity"]');
    picker.dispatchEvent(new CustomEvent("value-changed", {
      bubbles: true,
      composed: true,
      detail: { value: "binary_sensor.entrada_persona" },
    }));
  });
  await editor.locator('select[data-field="camera_detectors.0.event_type"]').selectOption("vehicle");

  const emitted = await page.evaluate(() => window.camEditorConfigs.at(-1));
  expect(emitted).toMatchObject({
    event_recording: { enabled: true },
    camera_detectors: [{ camera: "camera.entrada", entity: "binary_sensor.entrada_persona", event_type: "vehicle" }],
  });
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});

test("Camera triggers camera.record on detector activation and supports Apple Home clip timeline navigation", async ({ page }) => {
  await page.route("**/api/camera_proxy/**", route => route.fulfill({
    contentType: "image/svg+xml",
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#182235"/></svg>',
  }));
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => customElements.get("nodalia-camera-card"));

  await page.evaluate(() => {
    window.localStorage.removeItem("nodalia_camera_clips_v1");
    window.recordCalls = [];
    window.wsCalls = [];
    const hass = window.createHassFixture({
      entities: {
        "camera.entrada": {
          state: "streaming",
          attributes: { friendly_name: "Entrada", access_token: "tok-1" },
        },
        "binary_sensor.entrada_persona": {
          state: "off",
          attributes: { friendly_name: "Persona entrada" },
        },
        "binary_sensor.entrada_coche": {
          state: "off",
          attributes: { friendly_name: "Coche entrada" },
        },
      },
      overrides: {
        language: "es",
        locale: { language: "es" },
        callService(domain, service, data) {
          window.recordCalls.push({ domain, service, data });
          return Promise.resolve();
        },
        callWS(message) {
          window.wsCalls.push(message);
          if (message.type === "media_source/browse_media") {
            return Promise.resolve({
              children: [
                {
                  title: "entrada_20261223-101500_vehicle.mp4",
                  media_content_id: "media-source://media_source/local/nodalia_clips/entrada_20261223-101500_vehicle.mp4",
                },
                {
                  title: "entrada_20261223-112000_motion.mp4",
                  media_content_id: "media-source://media_source/local/nodalia_clips/entrada_20261223-112000_motion.mp4",
                },
              ],
            });
          }
          if (message.type === "media_source/resolve_media") {
            return Promise.resolve({ url: "/local/mock-clip.mp4" });
          }
          return Promise.resolve({});
        },
      },
    });
    window.clipHass = hass;
    const card = document.createElement("nodalia-camera-card");
    card.setConfig({
      entity: "camera.entrada",
      cameras: ["camera.entrada"],
      animations: { enabled: false },
      event_recording: {
        enabled: true,
        auto_record: true,
        duration: 25,
        lookback: 5,
        cooldown: 60,
        storage_path: "/media/nodalia_clips",
        media_source_dir: "media-source://media_source/local/nodalia_clips",
      },
      camera_detectors: [
        { camera: "camera.entrada", entity: "binary_sensor.entrada_persona", event_type: "person" },
        { camera: "camera.entrada", entity: "binary_sensor.entrada_coche", event_type: "vehicle" },
      ],
    });
    card.hass = hass;
    document.querySelector("#fixture").append(card);
    window.clipCard = card;
  });

  const card = page.locator("nodalia-camera-card");
  // No false trigger on initial mount.
  expect(await page.evaluate(() => window.recordCalls.length)).toBe(0);

  // Trigger person sensor -> records clip & shows active detector badge on preview.
  await page.evaluate(() => {
    window.clipHass.states["binary_sensor.entrada_persona"] = {
      ...window.clipHass.states["binary_sensor.entrada_persona"],
      state: "on",
    };
    window.clipCard.hass = { ...window.clipHass };
  });

  await expect(card.locator("[data-camera-active-detector]")).toBeVisible();
  expect(await page.evaluate(() => window.recordCalls.length)).toBe(1);
  const firstCall = await page.evaluate(() => window.recordCalls[0]);
  expect(firstCall.domain).toBe("camera");
  expect(firstCall.service).toBe("record");
  expect(firstCall.data.entity_id).toBe("camera.entrada");
  expect(firstCall.data.duration).toBe(25);
  expect(firstCall.data.lookback).toBe(5);
  expect(firstCall.data.filename).toMatch(/^\/media\/nodalia_clips\/entrada_\d{8}-\d{6}_person\.mp4$/);

  // Open expanded view -> Apple Home timeline lists media_source + newly recorded clips (3 total).
  await card.locator('[data-camera-action="camera-tap"]').click();
  await expect(card.locator("[data-camera-timeline]")).toBeVisible();
  await expect(card.locator('[data-camera-action="select-clip"]')).toHaveCount(3);

  // Filter by vehicle -> 1 clip shown.
  await card.locator('[data-camera-action="clip-filter"][data-clip-filter="vehicle"]').click();
  await expect(card.locator('[data-camera-action="select-clip"]')).toHaveCount(1);

  // Select clip -> resolves media_source URL and mounts video player + transport controls.
  await card.locator('[data-camera-action="select-clip"]').first().click();
  await expect(card.locator("[data-camera-clip-video]")).toHaveCount(1);
  await expect(card.locator("[data-camera-clip-video]")).toHaveAttribute("src", "/local/mock-clip.mp4");

  // Return to live -> closes clip video and restores live stream mode.
  await card.locator('[data-camera-action="return-live"]').click();
  await expect(card.locator("[data-camera-clip-video]")).toHaveCount(0);
  await expect(card.locator(".camera-timeline__live-btn")).toHaveClass(/is-live/);
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});

test("Camera expanded popup switches live camera stream cleanly between configured cameras", async ({ page }) => {
  await page.route("**/api/camera_proxy/**", route => route.fulfill({
    contentType: "image/svg+xml",
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#182235"/></svg>',
  }));
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => customElements.get("nodalia-camera-card"));

  await page.evaluate(() => {
    if (!customElements.get("ha-camera-stream")) {
      customElements.define("ha-camera-stream", class extends HTMLElement {});
    }
    const hass = window.createHassFixture({
      entities: {
        "camera.entrada": { state: "streaming", attributes: { friendly_name: "Entrada", access_token: "tok-1" } },
        "camera.jardin": { state: "streaming", attributes: { friendly_name: "Jardín", access_token: "tok-2" } },
      },
      overrides: { language: "es", locale: { language: "es" } },
    });
    const card = document.createElement("nodalia-camera-card");
    card.setConfig({
      entity: "camera.entrada",
      cameras: ["camera.entrada", "camera.jardin"],
      animations: { enabled: false },
    });
    card.hass = hass;
    document.querySelector("#fixture").append(card);
    window.switchCamCard = card;
  });

  const card = page.locator("nodalia-camera-card");
  await card.locator('[data-camera-action="camera-tap"]').first().click();
  await expect(card.locator(".camera-card__expanded-title")).toHaveText("Entrada");
  await expect.poll(() => page.evaluate(() => window.switchCamCard.shadowRoot.querySelector("ha-camera-stream")?.stateObj?.entity_id)).toBe("camera.entrada");

  // Click second camera tab inside open popup -> switches live stream, title, and active pill!
  await card.locator('[data-camera-action="switch-expanded"][data-camera-entity="camera.jardin"]').click();
  await expect(card.locator(".camera-card__expanded-title")).toHaveText("Jardín");
  await expect(card.locator('[data-camera-action="switch-expanded"][data-camera-entity="camera.jardin"]')).toHaveClass(/is-active/);
  await expect.poll(() => page.evaluate(() => window.switchCamCard.shadowRoot.querySelector("ha-camera-stream")?.stateObj?.entity_id)).toBe("camera.jardin");
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});
