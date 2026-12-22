import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("3.1.0 cards default to borderless card chrome while preserving styles.card.border overrides", () => {
  const cardFiles = [
    "nodalia-light-card.js",
    "nodalia-fan-card.js",
    "nodalia-humidifier-card.js",
    "nodalia-cover-card.js",
    "nodalia-climate-card.js",
    "nodalia-lock-card.js",
    "nodalia-alarm-panel-card.js",
    "nodalia-vacuum-card.js",
    "nodalia-advance-vacuum-card.js",
    "nodalia-entity-card.js",
    "nodalia-fav-card.js",
    "nodalia-person-card.js",
    "nodalia-scenes-card.js",
    "nodalia-weather-card.js",
    "nodalia-calendar-card.js",
    "nodalia-camera-card.js",
    "nodalia-circular-gauge-card.js",
    "nodalia-graph-card.js",
    "nodalia-power-flow-card.js",
    "nodalia-room-summary-card.js",
    "nodalia-news-card.js",
    "nodalia-insignia-card.js",
    "nodalia-notifications-card.js",
  ];

  for (const file of cardFiles) {
    const source = read(file);
    assert.match(source, /border: "none"/, `${file} should default to borderless card styling`);
  }
});

test("3.1.0 power flow reserves vertical clearance for top and bottom node labels", () => {
  const source = read("nodalia-power-flow-card.js");
  assert.match(source, /topLabelOverflow/);
  assert.match(source, /stripLabelOverflow/);
  assert.match(source, /padding-top: \$\{topLabelOverflow\}px;/);
  assert.match(source, /padding-bottom: \$\{stripLabelOverflow\}px;/);
  assert.match(source, /power-flow-card__home-popup-panel/);
});

test("3.1.0 room summary groups climate steppers and adds live status badges to quick controls", () => {
  const source = read("nodalia-room-summary-card.js");
  assert.match(source, /room-hub__climate-stepper/);
  assert.match(source, /room-hub__context-action--pill/);
  assert.match(source, /room-hub__context-badge/);
  assert.match(source, /max_width: "none"/);
});

test("3.1.0 calendar, camera, and climate popups use clean borderless bubble sheets", () => {
  const calendarSource = read("nodalia-calendar-card.js");
  const cameraSource = read("nodalia-camera-card.js");
  const climateSource = read("nodalia-climate-card.js");

  assert.match(calendarSource, /calendar-expanded__panel[\s\S]*border: 0;/);
  assert.match(calendarSource, /calendar-composer__panel\{[\s\S]*border:0;/);
  assert.match(cameraSource, /camera-card__expanded-panel\{[\s\S]*border:0;/);
  assert.match(climateSource, /climate-schedule-expanded__panel\{[\s\S]*border:0;/);
});
