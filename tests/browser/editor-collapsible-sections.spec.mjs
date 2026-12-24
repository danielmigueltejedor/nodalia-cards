import { expect, test } from "@playwright/test";

test("Visual editors start compact with only the first section expanded and toggle smoothly", async ({ page }) => {
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => Boolean(customElements.get("nodalia-power-flow-card")));

  await page.evaluate(async () => {
    const editor = await customElements.get("nodalia-power-flow-card").getConfigElement();
    editor.hass = window.makeHass({
      "sensor.grid": { state: "1200", attributes: { unit_of_measurement: "W" } },
      "sensor.solar": { state: "2400", attributes: { unit_of_measurement: "W" } },
    });
    editor.setConfig({ entities: { grid: { entity: "sensor.grid" }, solar: { entity: "sensor.solar" } } });
    document.querySelector("#fixture").append(editor);
    window.pfEditor = editor;
  });

  const editor = page.locator("nodalia-power-flow-card-editor");
  const sections = editor.locator(".editor > .editor-section");
  const count = await sections.count();
  expect(count).toBeGreaterThan(6);

  // First section (General) starts expanded; secondary sections start compactly collapsed.
  await expect(sections.nth(0)).not.toHaveClass(/is-collapsed/);
  await expect(sections.nth(1)).toHaveClass(/is-collapsed/);
  await expect(sections.nth(2)).toHaveClass(/is-collapsed/);

  // Clicking a collapsed section header expands it and keeps it open across HA updates.
  await sections.nth(1).locator(".editor-section__header").click();
  await expect(sections.nth(1)).not.toHaveClass(/is-collapsed/);
  await expect(sections.nth(1).locator('[data-editor-section-toggle]')).toHaveAttribute("aria-expanded", "true");

  await page.evaluate(() => {
    window.pfEditor.hass = window.makeHass({
      "sensor.grid": { state: "1500", attributes: { unit_of_measurement: "W" } },
      "sensor.solar": { state: "2600", attributes: { unit_of_measurement: "W" } },
    });
  });
  await expect(sections.nth(1)).not.toHaveClass(/is-collapsed/);

  // Clicking the header again collapses it cleanly.
  await sections.nth(1).locator(".editor-section__header").click();
  await expect(sections.nth(1)).toHaveClass(/is-collapsed/);
  await expect(sections.nth(1).locator('[data-editor-section-toggle]')).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});

test("Visual editor allows choosing card font presets or custom font family and applies it to the card", async ({ page }) => {
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => Boolean(customElements.get("nodalia-light-card")));

  await page.evaluate(async () => {
    const hass = window.makeHass({ "light.salon": { state: "on", attributes: { friendly_name: "Salón", brightness: 200 } } });
    const card = document.createElement("nodalia-light-card");
    const editor = await customElements.get("nodalia-light-card").getConfigElement();
    card.hass = hass;
    editor.hass = hass;
    card.setConfig({ entity: "light.salon" });
    editor.setConfig({ entity: "light.salon" });
    window.fontChanges = [];
    editor.addEventListener("config-changed", e => {
      window.fontChanges.push(e.detail.config);
      card.setConfig(e.detail.config);
    });
    document.querySelector("#fixture").append(editor, card);
    window.fontCard = card;
  });

  const editor = page.locator("nodalia-light-card-editor");
  await editor.locator('[data-editor-toggle="styles"]').click();
  await expect(editor.locator("[data-nodalia-font-select]")).toBeVisible();
  await editor.locator("[data-nodalia-font-select]").selectOption("serif");
  expect(await page.evaluate(() => window.fontChanges.at(-1)?.font_family)).toBe("serif");
  expect(await page.evaluate(() => window.fontCard.style.getPropertyValue("--nodalia-font-family"))).toContain("ui-serif");

  await editor.locator("[data-nodalia-font-select]").selectOption("__custom__");
  await editor.locator("[data-nodalia-font-input]").fill("Montserrat, sans-serif");
  await editor.locator("[data-nodalia-font-input]").dispatchEvent("change");
  expect(await page.evaluate(() => window.fontChanges.at(-1)?.font_family)).toBe("Montserrat, sans-serif");
  expect(await page.evaluate(() => window.fontCard.style.getPropertyValue("--nodalia-font-family"))).toBe("Montserrat, sans-serif");
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});
