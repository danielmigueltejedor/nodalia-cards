import { expect, test } from "@playwright/test";

test("3.1.0 borderless cards default to zero border and still honor explicit YAML border override", async ({ page }) => {
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => customElements.get("nodalia-light-card"));

  await page.evaluate(() => {
    const fixture = document.querySelector("#fixture");
    const hass = window.makeHass({
      "light.living": { state: "on", attributes: { friendly_name: "Salon", brightness: 180, color_temp_kelvin: 2900 } },
    });

    const defaultCard = document.createElement("nodalia-light-card");
    defaultCard.id = "light-default";
    defaultCard.setConfig({ entity: "light.living", animations: { enabled: false } });
    defaultCard.hass = hass;

    const customBorderCard = document.createElement("nodalia-light-card");
    customBorderCard.id = "light-custom-border";
    customBorderCard.setConfig({
      entity: "light.living",
      animations: { enabled: false },
      styles: { card: { border: "2px solid rgb(255, 0, 0)" } },
    });
    customBorderCard.hass = hass;

    fixture.append(defaultCard, customBorderCard);
  });

  const defaultBorder = await page.locator("#light-default").locator("ha-card").evaluate(el => getComputedStyle(el).borderTopWidth);
  const customBorder = await page.locator("#light-custom-border").locator("ha-card").evaluate(el => ({
    width: getComputedStyle(el).borderTopWidth,
    style: getComputedStyle(el).borderTopStyle,
  }));

  expect(defaultBorder).toBe("0px");
  expect(customBorder).toEqual({ width: "2px", style: "solid" });
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});

test("3.1.0 power flow high-density layout prevents header chips from overlapping solar or clipping battery", async ({ page }) => {
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => customElements.get("nodalia-power-flow-card"));

  await page.evaluate(() => {
    const fixture = document.querySelector("#fixture");
    fixture.style.width = "420px";
    const card = document.createElement("nodalia-power-flow-card");
    card.setConfig({
      title: "Energia",
      layout: "circular",
      entities: {
        solar: { entity: "sensor.solar_power", secondary_info: { entity: "sensor.solar_today" } },
        grid: { entity: "sensor.grid_power", secondary_info: { entity: "sensor.grid_today" } },
        battery: { entity: "sensor.battery_power", state_of_charge: "sensor.battery_soc" },
        home: { entity: "sensor.home_power" },
        gas: { entity: "sensor.gas_flow" },
        water: { entity: "sensor.water_flow" },
        individual: [
          { entity: "sensor.ev_charger", name: "Coche EV", icon: "mdi:ev-station" },
          { entity: "sensor.hvac_power", name: "Aerotermia", icon: "mdi:heat-pump" },
        ],
      },
      consumption_chips: {
        day_entity: "sensor.energy_today",
        month_entity: "sensor.energy_month",
      },
      animations: { enabled: false },
    });
    card.hass = window.makeHass({
      "sensor.solar_power": { state: "3420", attributes: { unit_of_measurement: "W" } },
      "sensor.solar_today": { state: "18.4", attributes: { unit_of_measurement: "kWh" } },
      "sensor.grid_power": { state: "-850", attributes: { unit_of_measurement: "W" } },
      "sensor.grid_today": { state: "4.1", attributes: { unit_of_measurement: "kWh" } },
      "sensor.battery_power": { state: "-620", attributes: { unit_of_measurement: "W" } },
      "sensor.battery_soc": { state: "84", attributes: { unit_of_measurement: "%" } },
      "sensor.home_power": { state: "1950", attributes: { unit_of_measurement: "W" } },
      "sensor.gas_flow": { state: "0.8", attributes: { unit_of_measurement: "m3/h" } },
      "sensor.water_flow": { state: "120", attributes: { unit_of_measurement: "L" } },
      "sensor.ev_charger": { state: "1450", attributes: { unit_of_measurement: "W" } },
      "sensor.hvac_power": { state: "500", attributes: { unit_of_measurement: "W" } },
      "sensor.energy_today": { state: "14.2", attributes: { unit_of_measurement: "kWh" } },
      "sensor.energy_month": { state: "312", attributes: { unit_of_measurement: "kWh" } },
    });
    fixture.append(card);
  });

  const card = page.locator("nodalia-power-flow-card");
  await expect(card.locator(".power-flow-card__status-chips")).toBeVisible();
  await expect(card.locator(".power-flow-card__node--solar")).toBeVisible();

  const geometry = await card.evaluate((host) => {
    const root = host.shadowRoot;
    const cardRect = root.querySelector("ha-card").getBoundingClientRect();
    const headerRect = root.querySelector(".power-flow-card__status-chips").getBoundingClientRect();
    const solarNode = root.querySelector(".power-flow-card__node--solar");
    const solarInfo = solarNode?.querySelector(".power-flow-card__node-info")?.getBoundingClientRect();
    const solarCircle = solarNode?.querySelector(".power-flow-card__node-circle")?.getBoundingClientRect();
    const batteryNode = root.querySelector(".power-flow-card__node--battery");
    const batteryInfo = batteryNode?.querySelector(".power-flow-card__node-info")?.getBoundingClientRect();
    return {
      cardTop: cardRect.top,
      cardBottom: cardRect.bottom,
      headerBottom: headerRect.bottom,
      solarTop: Math.min(solarInfo?.top ?? Infinity, solarCircle?.top ?? Infinity),
      batteryBottom: batteryInfo?.bottom ?? 0,
    };
  });

  expect(geometry.solarTop).toBeGreaterThanOrEqual(geometry.headerBottom - 1);
  expect(geometry.batteryBottom).toBeLessThanOrEqual(geometry.cardBottom + 2);
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});

test("3.1.0 room summary organizes quick controls with climate stepper and live badges", async ({ page }) => {
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => customElements.get("nodalia-room-summary-card"));

  await page.evaluate(() => {
    const fixture = document.querySelector("#fixture");
    const card = document.createElement("nodalia-room-summary-card");
    card.setConfig({
      name: "Salon",
      icon: "mdi:sofa",
      temperature: "sensor.salon_temp",
      humidity: "sensor.salon_hum",
      lights: ["light.salon_1", "light.salon_2"],
      covers: ["cover.salon"],
      climate: "climate.salon",
      animations: { enabled: false },
    });
    card.hass = window.makeHass({
      "sensor.salon_temp": { state: "22.4", attributes: { unit_of_measurement: "°C" } },
      "sensor.salon_hum": { state: "48", attributes: { unit_of_measurement: "%" } },
      "light.salon_1": { state: "on", attributes: { friendly_name: "Techo" } },
      "light.salon_2": { state: "off", attributes: { friendly_name: "Lampara" } },
      "cover.salon": { state: "open", attributes: { current_position: 60 } },
      "climate.salon": { state: "heat", attributes: { temperature: 21.5, current_temperature: 22.4, unit_of_measurement: "°C" } },
    });
    fixture.append(card);
  });

  const card = page.locator("nodalia-room-summary-card");
  await expect(card.locator(".room-hub__climate-stepper")).toBeVisible();
  await expect(card.locator(".room-hub__climate-readout")).toContainText("21.5°");
  await expect(card.locator('[data-room-action="quick:lights_off"] .room-hub__context-badge')).toHaveText("1/2");
  await expect(card.locator('[data-room-action="quick:covers_close"] .room-hub__context-badge')).toHaveText("60%");
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});
