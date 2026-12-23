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

test("3.1.0 device sliders render visible circular tactile thumbs across light, fan, humidifier, cover, and compact climate", async ({ page }) => {
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() =>
    customElements.get("nodalia-light-card")
    && customElements.get("nodalia-fan-card")
    && customElements.get("nodalia-humidifier-card")
    && customElements.get("nodalia-cover-card")
    && customElements.get("nodalia-climate-card"),
  );

  await page.evaluate(() => {
    const fixture = document.querySelector("#fixture");
    fixture.style.width = "380px";
    const hass = window.makeHass({
      "light.living": { state: "on", attributes: { friendly_name: "Salon", brightness: 180, supported_color_modes: ["brightness"] } },
      "fan.bedroom": { state: "on", attributes: { friendly_name: "Ventilador", percentage: 60, supported_features: 1 } },
      "humidifier.bedroom": { state: "on", attributes: { friendly_name: "Humidificador", humidity: 50, min_humidity: 30, max_humidity: 80 } },
      "cover.living": { state: "open", attributes: { friendly_name: "Persiana", current_position: 65, supported_features: 15 } },
      "climate.living": { state: "heat", attributes: { friendly_name: "Termostato", temperature: 21.5, current_temperature: 20.5, min_temp: 16, max_temp: 28, hvac_modes: ["off", "heat", "cool"], supported_features: 1 } },
    });
    const specs = [
      ["nodalia-light-card", { entity: "light.living", animations: { enabled: false } }, ".light-card__slider-thumb[data-light-control='brightness']"],
      ["nodalia-fan-card", { entity: "fan.bedroom", animations: { enabled: false } }, ".fan-card__slider-thumb"],
      ["nodalia-humidifier-card", { entity: "humidifier.bedroom", animations: { enabled: false } }, ".humidifier-card__slider-thumb"],
      ["nodalia-cover-card", { entity: "cover.living", animations: { enabled: false } }, ".fan-card__slider-thumb"],
      ["nodalia-climate-card", { entity: "climate.living", layout: "compact", animations: { enabled: false } }, ".climate-card__compact-slider-thumb"],
    ];
    for (const [tag, cfg, selector] of specs) {
      const card = document.createElement(tag);
      card.dataset.thumbSelector = selector;
      card.setConfig(cfg);
      card.hass = hass;
      fixture.append(card);
    }
  });

  const metrics = await page.evaluate(() =>
    Array.from(document.querySelectorAll("#fixture > *")).map((card) => {
      const thumb = card.shadowRoot?.querySelector(card.dataset.thumbSelector);
      const rect = thumb?.getBoundingClientRect();
      const style = thumb ? getComputedStyle(thumb) : null;
      return {
        tag: card.tagName.toLowerCase(),
        display: style?.display,
        width: rect?.width ?? 0,
        height: rect?.height ?? 0,
        radius: style?.borderRadius,
      };
    }),
  );

  for (const item of metrics) {
    expect(item.display, item.tag).toBe("block");
    expect(item.width, item.tag).toBeGreaterThanOrEqual(18);
    expect(Math.abs(item.width - item.height), item.tag).toBeLessThanOrEqual(0.5);
    expect(item.radius, item.tag).toBe("999px");
  }
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});

test("3.1.0 climate dial mode buttons stay inside the inner dial circle without touching the arc", async ({ page }) => {
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => customElements.get("nodalia-climate-card"));

  await page.evaluate(() => {
    const fixture = document.querySelector("#fixture");
    fixture.style.width = "380px";
    const card = document.createElement("nodalia-climate-card");
    card.setConfig({
      entity: "climate.living",
      animations: { enabled: false },
    });
    card.hass = window.makeHass({
      "climate.living": {
        state: "heat",
        attributes: {
          friendly_name: "Termostato",
          hvac_modes: ["off", "heat", "cool", "auto"],
          hvac_action: "heating",
          temperature: 21.5,
          current_temperature: 20.5,
          min_temp: 16,
          max_temp: 28,
          supported_features: 1,
        },
      },
    });
    fixture.append(card);
  });

  const geometry = await page.locator("nodalia-climate-card").evaluate((host) => {
    const root = host.shadowRoot;
    const dial = root.querySelector(".climate-card__dial");
    const dialRect = dial.getBoundingClientRect();
    const cx = dialRect.left + (dialRect.width / 2);
    const cy = dialRect.top + (dialRect.height / 2);
    const innerRadius = dialRect.width * (101 / 280);
    const buttons = Array.from(root.querySelectorAll(".climate-card__dial-controls .climate-card__mode-button"));
    const maxButtonCornerDist = Math.max(
      ...buttons.map((btn) => {
        const r = btn.getBoundingClientRect();
        const bx = r.left + (r.width / 2);
        const by = r.top + (r.height / 2);
        return Math.hypot(bx - cx, by - cy) + (r.width / 2);
      }),
    );
    const headerChips = Array.from(root.querySelectorAll(".climate-card__chip")).map(el => el.textContent?.trim());
    return {
      buttonCount: buttons.length,
      innerRadius,
      maxButtonCornerDist,
      headerChips,
    };
  });

  expect(geometry.buttonCount).toBeGreaterThanOrEqual(3);
  expect(geometry.maxButtonCornerDist).toBeLessThan(geometry.innerRadius - 2);
  expect(geometry.headerChips.some(chip => chip?.includes("20.5") || chip?.includes("20,5"))).toBe(false);
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});

test("3.1.0 graph card uses non-scaling crisp stroke and renders live endpoint indicator", async ({ page }) => {
  await page.goto("/tests/fixtures/browser.html");
  await page.waitForFunction(() => customElements.get("nodalia-graph-card"));

  await page.evaluate(() => {
    const fixture = document.querySelector("#fixture");
    fixture.style.width = "380px";
    const now = Date.now();
    const samples = Array.from({ length: 12 }, (_, idx) => ({
      entity_id: "sensor.temp",
      s: String((20 + Math.sin(idx * 0.6) * 1.4).toFixed(2)),
      state: String((20 + Math.sin(idx * 0.6) * 1.4).toFixed(2)),
      lu: Math.floor((now - ((11 - idx) * 3600000)) / 1000),
      last_changed: new Date(now - ((11 - idx) * 3600000)).toISOString(),
    }));
    const hass = window.makeHass({
      "sensor.temp": { state: "21.4", attributes: { friendly_name: "Temperatura", unit_of_measurement: "°C" } },
    });
    hass.callApi = async () => [samples];
    hass.callWS = async (msg) => {
      if (msg?.type === "history/history_during_period") return { "sensor.temp": samples };
      return {};
    };
    const card = document.createElement("nodalia-graph-card");
    card.setConfig({ entity: "sensor.temp", animations: { enabled: false } });
    card.hass = hass;
    fixture.append(card);
  });

  await expect(page.locator("nodalia-graph-card").locator(".graph-card__chart-series-line")).toBeVisible();
  const graphProps = await page.locator("nodalia-graph-card").evaluate((host) => {
    const line = host.shadowRoot.querySelector(".graph-card__chart-series-line");
    const liveDot = host.shadowRoot.querySelector(".graph-card__live-dot");
    return {
      vectorEffect: getComputedStyle(line).vectorEffect,
      hasLiveDot: Boolean(liveDot && liveDot.getBoundingClientRect().width >= 6),
    };
  });

  expect(graphProps.vectorEffect).toBe("non-scaling-stroke");
  expect(graphProps.hasLiveDot).toBe(true);
  expect(await page.evaluate(() => window.bundleErrors)).toEqual([]);
});
