# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project follows semantic versioning.

> Alpha, beta and release-candidate notes are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md). This file lists **stable** releases only.

---

## [3.1.0] - 2026-12-24

Feature and design release **3.1.0** elevates the entire Nodalia Cards suite with a unified borderless bubble & planar crystal-lens visual system, Apple Home–style camera clip timelines, compact collapsible visual editors with per-card typography control, fluid critically-damped spring animations, and deep runtime performance optimizations (validated across `3.1.0-alpha.1` through `3.1.0-alpha.6`). Existing YAML, resource paths, and controls remain fully compatible.

### Added

- **Camera Card Apple Home–Style Clip Timeline & Motion/Event Recording:** configure binary sensors (motion, person, vehicle, pet, doorbell, etc.) directly from the visual editor to trigger automatic clip recording and browse captured events in a clean timeline inside the expanded Camera viewer, with one-tap switching between live view and recorded clips.
- **Per-Card Typography Selector & Global Theme Inheritance:** choose between distinct built-in font styles (*Rounded cozy*, *System / Home Assistant*, *Geometric*, *Humanist*, *Editorial Serif*, *Monospace*) or a custom font family directly from every card's visual editor, while respecting global `--nodalia-font-family` theme overrides across all 25 cards, embedded child cards, buttons, and body-portaled popups.

### Changed

- **Borderless Bubble Identity & Planar Crystal-Lens Finish:** remove outer card frames (`--ha-card-border-width: 0px`) and harsh wireframe rings across all 25 cards while preserving rich ambient light/climate glows, refined silk gradients in both Light and Dark Mode, and a crisp flat planar crystal-lens button aesthetic (`linear-gradient(180deg, ...)`) across controls, tinted badges, active presets, navigation dock tabs, and Media Player frosted-artwork buttons (`backdrop-filter: blur(22px) saturate(1.35)`).
- **Comprehensive Card & Popup Refinements:**
  - **Room Summary & Advance Vacuum:** cleaner integrated room layouts, refined mobile typography scaling, and redesigned map/control hierarchy without overlapping chips or overflowing titles on phone viewports.
  - **Sliders, Dials & Graphs:** redesigned tactile pill sliders with circular crystal thumbs across Light, Fan, Humidifier, Cover, and Compact Climate; smoother Graph Card curves and clamped floating tooltips; and cleaner glass modal/sheet presentations for Calendar, Climate Schedule, Camera, Energy, and Weather popups.
  - **Compact Collapsible Visual Editors:** reorganize all 25 visual editors into tidy collapsible accordion sections so complex configurations stay uncluttered and easy to navigate.
- **Suite-Wide Spring Motion & Tactile Feedback:** standardize critically-damped Apple spring curves (`cubic-bezier(0.22, 1, 0.36, 1)`), GPU-composited `translate3d` entrances, individual CSS `scale` press feedback (`75ms` press, `240ms` spring settle), global `touch-action: manipulation` (zero 300 ms iOS tap delay), and liquid spring-gliding slider transitions with instant 0 ms finger tracking during `.is-dragging`.

### Performance

- **Lower GPU & Runtime Overhead:** remove 24 permanent idle `will-change` GPU layer promotions, rewrite `src/shared/view-reconcile.ts` for zero-allocation DOM reconciliation on frequent Home Assistant state ticks, avoid redundant `--nodalia-font-family` style invalidations, immediately pause/unload detached `<video>` elements and cancel stale clip requests in Camera Card, and clean up pending `requestAnimationFrame` handles in Scenes scroll restoration.

### Fixed

- **Climate Card Tint & Crystal Dial:** preserve full warm/cool tinted backgrounds in Light and Dark Mode (fixing missing `display: block` on `ha-card`, `--card-background-color` fallbacks, and removing the muddy lower gray wash), and keep crystal dial elevation and specular bevels intact even when animations are disabled or `prefers-reduced-motion` is active.
- **Mobile Hover Tooltips & Weather Popup Stacking:** animate Graph and Weather hover tooltips using `opacity` and `scale` without overwriting `transform: translate(-50%, ...)` so mobile tooltips always stay clamped within viewport edges, and isolate Weather hero stacking order so forecast popups always render cleanly above the animated weather icon.
- **Synced Slider Thumbs & Energy Chip Overflow:** lock circular slider thumbs to their colored fill bars during power-on fill and power-off collapse across Light, Fan, and Humidifier, and prevent Energy / Power Flow metric chips from overlapping with dense datasets.
- **Calendar & Typography Consistency:** harden Calendar dark-mode background fallbacks, fix Camera expanded live-view switching and lock dock alignment, ensure `<button>`/`<input>`/`<select>` elements inherit `font-family` across all cards, and propagate `--nodalia-font-family` to News Card and Camera's expanded portal.

## [3.0.8] - 2026-12-15

Maintenance and security release **3.0.8** consolidates a two-pass security, reliability, and performance audit across all cards and shared helpers (previously tested in `3.0.8-alpha.1` and `3.0.8-alpha.2`). Existing YAML, resource paths, and controls stay the same.

### Security

- **Unified CSS sanitization:** consolidate duplicated CSS sanitizers into `src/shared/css-sanitize.ts` across Shared Utils, Calendar, Navigation Bar, Notifications, Scenes, Circular Gauge, and Advance Vacuum. Reject CSS backslash escapes (`\`), `url(...)`, `expression(...)`, `@import` (fixing the broken `\b@import\b` word-boundary check), and ASCII control characters consistently — including untrusted external calendar event color metadata — while keeping valid `var(...)`, `color-mix(...)`, `calc(...)`, and gradient values working.
- **Navigation and URL hardening:** harden `sanitizeActionUrl`, `sanitizeIframeUrl`, and News URL checks to reject ASCII control characters, `/\` backslash protocol-relative bypasses, and empty-host HTTP(S) URLs, and sanitize in-app navigation targets across Entity, Vacuum, Advance Vacuum, Insignia, Room Summary, Navigation Bar, and Power Flow before calling `hass.navigate`, `history.pushState`, or dispatching `hass-navigate`.
- **Markup and CSS `url(...)` escaping:** percent-encode unsafe characters in CSS `url(...)` values (`encodeCssUrl`) in Room Summary, Navigation Bar, and Media Player; escape single quotes in News `escapeHtml`; escape class/toggle attributes in shared utils; and guard `decodeURIComponent` in webhook URL normalization against malformed `%` sequences.
- **Dependencies:** update `minimatch` (`>=11.0.8`) and `cross-spawn` (`>=7.1.1`) overrides to resolve all five open Dependabot advisories.

### Fixed

- **Advance Vacuum:** rebuild map calibration cleanly when `setConfig` runs again (#394).
- **go2rtc Player:** encode UTF-8 HLS playlists safely without `window.btoa` failures, fall back cleanly on HLS setup errors, and evict stale MSE buffer segments when buffered playback exceeds 30 s even under continuous frame queues.
- **Media Player Artwork:** guard `loadArtworkPalette` against duplicate settlement, abort stalled image loads on timeout, and bound `MediaPlayerArtworkController.recentByEntity` to 32 entries with LRU eviction.
- **Shared Utils:** check own-property presence in `deepEqual` so objects with distinct `undefined` keys (`{ x: undefined }` vs `{ y: undefined }`) are no longer treated as equal.

### Performance

- **Lower update overhead:** reuse normalized configuration in Room Summary `_getRenderSignature`, reuse per-entity revisions in Power Flow `_syncTrackedEntitiesStamp`, skip redundant `JSON.stringify({})` work in Entity Card for unconfigured Air Quality/Battery/Network sections, replace `JSON.stringify` in Lock Card `set hass` with a lightweight direct string signature, scan `zone.*` states with zero array allocations in Person Card, and check `hass.states` hydration in O(1) without allocating `Object.keys(hass.states)`.
- **Cached locale formatting and color probes:** reuse cached `Intl.NumberFormat`, `Intl.DateTimeFormat`, and `Intl.RelativeTimeFormat` instances across Graph (`formatHoverTimestamp`), News (`formatRelativePublished`), Notifications, and Camera; avoid rescheduling Notifications background-sync timers on unchanged `set hass` ticks; and cache static non-theme CSS color probe resolutions across Circular Gauge, Climate, Media Player, and Bubble Contrast.

## [3.0.7] - 2026-11-20

Maintenance release **3.0.7** places Advance Vacuum room buttons on the map when the integration already publishes calibration, room centers and map dimensions. Existing YAML, resource paths and controls stay the same.

### Fixed

- **Advance Vacuum:** each room button appears over its place on the map, including the first load on a phone and when the served image is a different size from the map's logical dimensions. Buttons are no longer grouped in a corner or left as a full list under the map when the map entity already has usable data.
- **Advance Vacuum:** calibration points are read from the configured map entity unless calibration is explicitly disabled, and a valid room center is enough when the room has no polygon.
- **Advance Vacuum:** the list under the map remains only for a room that still cannot be placed after the map has settled. A slow image stays a transient state and does not become that list.

## [3.0.6] - 2026-11-17

Maintenance release **3.0.6** reduces animation and rendering work when Home Assistant sends frequent entity updates, while keeping card entrances on a new dashboard view. Existing YAML, resource paths and controls stay the same.

### Fixed

- Frequent entity updates no longer keep extending card entrance animations after the view has already appeared.
- Light, Fan, Humidifier and Vacuum drop idle rendering hints so idle controls do less work between interactions.

### Added

- Large-dashboard and accelerated twelve-hour lifecycle diagnostics help investigate long-session performance. They do not replace testing with a real dashboard and browser.

## [3.0.5] - 2026-11-05

Maintenance release **3.0.5** keeps unavailable status icons inside their badges, fits the Media Player horizontal layout beside its artwork, and offers entity suggestions that match what each card shows. Existing YAML, resource paths and controls stay the same.

### Fixed

- Unavailable badges keep the status icon inside its bubble on every card, including dense layouts and Media Player TV artwork.
- The Media Player horizontal layout keeps playback controls beside the artwork bubble, and that layout is only used when the card spans 7 or more columns.
- Adding a card from an entity now previews real variants. A switch no longer offers two identical rows, and lights, fans, covers, vacuums and humidifiers suggest compact, slider, control or circular layouts only when that entity can show them.
- Weather and Calendar still catch a forecast subscription that fails immediately, and go2rtc resumes video after a display change.

## [3.0.4] - 2026-10-24

Maintenance release **3.0.4** improves the readability and layout consistency of Nodalia Cards without changing Home Assistant YAML, resource paths or existing controls.

### Fixed

- **Media Player TV:** source labels such as YouTube have stronger contrast in dark mode; active YouTube programme thumbnails appear inside the circular device artwork when Home Assistant supplies a safe `entity_picture`. Off/idle TVs retain the normal icon rather than showing an old video cover.
- **Media Player names:** TV cards show their device name when no programme is available, and programme titles use the available space before wrapping. Idle speaker titles have more separation from their icon.
- **Entity, Light, Fan and Humidifier:** consistent spacing between icon and title without additional invisible Entity Card padding.
- **Fav Card alarm:** tiles wider than three columns align the icon and name vertically without shifting their horizontal position; supercompact tiles of three columns or fewer remain centered in both axes, and expanded alarm controls retain their layout.
- **Camera Lock:** related lock controls use a compact horizontal arrangement below the camera instead of obscuring the feed.
- **Media Player TV appearance:** remove the separate dark title panel and allow two readable title lines.

## [3.0.3] - 2026-10-13

Maintenance release for Nodalia Cards 3. Fav Card responds immediately and remembers light colors, and every card uses the same rounded keyboard focus frame. Existing YAML, resource paths and Engine compatibility remain unchanged.

### Fixed

- **Fav Card:** on/off toggles immediately update the icon, state and tint while Home Assistant confirms the command. Rapid toggles follow the displayed state, stale readings do not flicker, and failed or unconfirmed commands return to the actual state.
- **Fav Card with lights:** turning a light on immediately restores its last RGB color or color temperature, sharing Light Card's remembered visual state. The tint remains stable during an initial on/brightness-only acknowledgement, follows the reported color when it arrives, and respects custom on colors.
- **Keyboard focus across all 25 cards:** one shared 2 px frame follows the complete card surface and its rounded corners. Graph no longer draws a second rectangle inside its header, value or chart; Power Flow's frame surrounds the entire card without being covered or thinned by its content. Nested controls retain meaningful focus feedback, including native text fields and dialogs.
- **Focus visibility:** keyboard navigation shows the frame when appropriate; mouse and touch input do not leave it behind. Modifier keys and browser shortcuts do not create a frame, rerenders preserve the input mode, and losing focus removes the frame.
- **Power Flow on mobile:** the compact grid/home layout reserves space for the grid name and power labels, keeping them inside the card and its frame even with larger chips.
- **Scenes, Weather and Calendar:** main actions can be reached and activated with the keyboard. Available scenes participate in Tab navigation, and Calendar restores focus after closing its expanded view.

## [3.0.2] - 2026-10-09

Maintenance release for Nodalia Cards 3. Dashboards do much less work every time Home Assistant reports a change, News and Advanced Vacuum issues are fixed, Insignia reads its state properly, and keyboard focus frames follow the rounded cards. Existing YAML, resources and visual editors keep working unchanged.

### Improved

- **Faster dashboards.** Home Assistant updates that do not concern a card no longer make it serialize its whole shadow tree to learn whether it had already rendered; that was the main cost of the many updates a busy installation receives. Advanced Vacuum and Vacuum also stop rescanning every entity on each update (the saving grows with the number of entities in Home Assistant), and number and date formatting reuse shared locale formatters. Measured against the published 3.0.1 on a 25-card dashboard:

| Page work, median ms (lower is better) | Chromium | WebKit | iPhone WebKit |
|---|---:|---:|---:|
| 120 updates that do not concern any card (25-card dashboard) | 66.4 → 32.7 (−51%) | 140 → 30 (−79%) | 140 → 30 (−79%) |
| 120 updates that change cards (25-card dashboard) | 145 → 109.7 (−24%) | 257 → 137 (−47%) | 245 → 128 (−48%) |
| Advanced Vacuum: 120 robot state updates | 140.2 → 91 (−35%) | 128 → 94 (−27%) | 121 → 87 (−28%) |
| Advanced Vacuum: 120 updates to its own entity | 97.1 → 83.1 (−14%) | 93 → 78 (−16%) | 96 → 78 (−19%) |
| Advanced Vacuum: helper discovery among 1,700 extra entities | 71.3 → 54.5 (−24%) | 69 → 56 (−19%) | 69 → 55 (−20%) |
| Advanced Vacuum: 20 new map frames | 17.8 → 13.1 (−26%) | 22 → 19 (−14%) | 20 → 17 (−15%) |
| Mounting the 25-card dashboard | 67.8 → 71.4 (+5%) | 79 → 82 (+4%) | 79 → 81 (+3%) |

Mounting a dashboard is not faster (a few percent slower in these runs). Lock state transitions on Chromium vary too much between runs to call. Full tables for every card, engine and workload, with raw samples, are in the [benchmark report](./docs/benchmarks/3.0.2-alpha.4-vs-3.0.1.md). Chromium and WebKit only: Firefox cannot run the benchmark on the reference Mac.

### Fixed

- **News:** "Read more" and the article itself open the item's link again with a mouse in the default magazine layout. (#325)
- **Advanced Vacuum:** after starting a routine, pause, modes and dock controls stay available for the whole cleaning session, and the routine list returns when it ends. (#326)
- **Insignia:** choosing a manual tint color in the visual editor recolors the card; gradient backgrounds are kept under the tint; states are shown translated ("Away" instead of `not_home`) in the Home Assistant language; and the separator dot is neutral for an away person, an off fan or humidifier and unavailable states instead of green or blue.
- **Gradient backgrounds:** Alarm Panel, Camera, Circular Gauge, Climate, Cover, Entity, Fan, Fav, Graph, Humidifier, Light, Person, Scenes, Vacuum and Weather keep a gradient or image `styles.card.background` when the card is active or tinted instead of losing both background and tint.
- **Styles written as multi-line YAML** (`>` or `|`), such as long gradients, are no longer discarded and replaced by the default in any card.
- **Taps after a long press:** if the finger slid away (or a dialog opened over the card) before releasing a long press, the next real tap did nothing on Person, Insignia, Weather, Entity, Vacuum, Climate, Scenes, Room Summary and Camera. It runs now.
- **Keyboard focus frames** follow the rounded corners of Circular Gauge, Power Flow, Insignia and the Camera feed instead of a square that the card cut off. Light, Fan, Humidifier and Vacuum use the same 2 px primary-color frame as the other cards.

## [3.0.1] - 2026-10-06

Maintenance release for Nodalia Cards 3. It fixes dashboard flicker in Masonry views, unexpected scrolling on iPhone and iPad, and taps that were ignored after using a slider. Existing YAML, resources and Engine pairing remain unchanged.

### Added

- Lock Card plays the same short entrance as the other cards when the dashboard opens, and its visual editor gains an **Animations** section (`animations.enabled`, `animations.content_duration`). Home Assistant updates never replay it, reduced-motion preferences are respected and slide-to-unlock still requires the full gesture.

### Changed

- Lock Card state changes animate the icon, text and colors smoothly while the controls update immediately.
- Advanced Vacuum updates its live map in place instead of rebuilding it. New map frames take 60–64% less work and robot updates finish 17–34% sooner in the reference browsers, without touching unchanged map layers. Lock state transitions add a small, bounded cost. See the [3.0.1 benchmark report](./docs/benchmarks/3.0.1-alpha.2-maintenance.md).

### Fixed

- Light, Fan, Humidifier, Cover, Entity, Alarm Panel, Favourite, Vacuum and Media Player cards no longer make **Masonry, Sidebar and Panel** views flicker continuously or become impossible to use. Sections dashboards keep their automatic row resizing. (#321)
- Pressing Humidifier, Fan or Cover controls on Safari/iOS no longer scrolls the dashboard or pushes the card out of view. Layout is unchanged. (#320)
- After moving a Light, Fan, Humidifier or Cover slider, the next tap on the power button or card works on the first try.
- Weather rain falls below and behind the cloud. Humidifier particles move outwards and dehumidifier particles inwards, based on the entity type, action or mode. (#318)

## [3.0.0] - 2026-10-06

Nodalia Cards 3 completes the checked-source migration and brings consistent media, lock and device controls to existing dashboards. Stable 3.0.0 promotes the validated RC1 runtime without card behavior changes.

### Added

- Reproducible published-asset benchmarks with per-engine raw samples, statistics, profile isolation and verified post-release performance notes. The completed RC reference preserves all raw attempts, per-engine results and explicit limitations.
- Native Lock Card with deliberate slide/keyboard unlock confirmation, centered icon chips, shared visual-editor Styles controls and native embedding in Room Summary.
- Dedicated Nodalia Cards 3 header artwork for the stable 3.0.0 release notes.
- Version 3 upgrade and contributor guides covering unchanged YAML/resource paths, checked sources and release validation.

### Changed

- Graph, Gauge and Power Flow reuse bounded locale/precision formatters instead of constructing them for every reading. Explicit Advance Vacuum room/activity tracking avoids full entity-catalog scans when auto-detection is disabled.
- Editor translation data and identical editor styles are shared more compactly, preserving all twelve locales, public APIs and standalone resources. Existing size budgets stay unchanged.
- All 25 cards, visual editors and shared runtimes now build from strictly checked TypeScript, with typed lint and zero suppression/import-cycle debt. Existing custom elements, standalone artifacts and the single HACS resource remain compatible.
- Media transport stays centered between auxiliary controls. Buttons, transport capsules and stacked-player selectors share translucent artwork tint; dashboard entrance preserves the glass reflection and warm palettes apply immediately.
- Room Summary keeps media players on its main screen and renders lock entities with native Lock Card. Alarm Panel and Entity request four Sections columns; Weather and Calendar request six.
- Retired migration/catalog tools, duplicate translation shards and local translation caches are removed. Architecture, audit, performance, roadmap and translation guides describe the completed version 3 implementation.
- Weblate synchronization rebuilds checked locale data, lookup artifacts, the HACS bundle and manifest together.

### Fixed

- Summary retires private holds on authentication replacement; paused Media/embedded Summary avoid identical progress writes; Humidifier restores native control focus after consumed-state renders. Engine v3 dispatch rejects retired owners and respects newer completed negotiation without reviving expired availability.
- Automatic Advance Vacuum helper discovery shares its catalog lookup only within a synchronous HA assignment, retaining fresh availability/registry checks between updates.
- Live Sections row changes switch between automatic and fixed wrapper sizing without remounting cards. News cancels pending helper writes after configuration or HA connection/authentication/user changes and refreshes helper history for the new context.
- Automatic Sections rows shrink after interleaved favourite and device-control updates in Safari/iOS. Native inline card wrappers are normalized during the card lifecycle; existing size observers report settled height changes without rebuilding controls or resizing the window. Explicit wrapper layouts and visibility remain intact.

- Navigation Media Player name, status, time and collapse surfaces share the controls' translucent artwork tint and blur. TV source selectors scroll without overlapping shadows clipped into a rectangular background. Alarm favourites release their expanded height after collapse, including rapid toggles and HA feedback.
- Advance Vacuum installs complete styles on first mount and falls back from malformed CSS functions. Pinch gestures retain their map/marker nodes through HA feedback and native touch handoff; cleaning updates no longer replay entrance/panel animations. Preset commands avoid linked duplicates and rejected or retired selections cannot leave stale mode feedback.
- Narrow idle Music Assistant controls no longer overlap; Advanced Vacuum pinch updates preserve the mounted map and reduce rendering work. Rain templates separate probability and current temperature, and the Engine bridge negotiates API 3 with API 2 fallback.

- Vacuum localizes charger-disconnected states and truncates long status chips with ellipsis while preserving full title text.
- Rain templates retain forecast probability in `{value}` and expose explicit temperature fields, preserving valid zero and temperature units.
- Pending asynchronous work is retired across configuration, HA connection/user and view changes. Native focus, draft fields and cancelled gestures retain their intended behavior.


### Migration

- Existing YAML, custom elements, legacy aliases and the HACS resource path remain compatible. No resource replacement or Engine installation is required.
- Optional Nodalia Cards Engine 3.0.0 supports API 3; API 2 fallback remains available.
- See [the upgrade guide](./docs/upgrading-to-3.md). Reload every browser or Companion App after updating.

### Validation

- Stable promotes the RC runtime with only release-version declarations and documentation changes. Exact stable static, strict types, lint, translation, build and four-browser functional checks run before publication.
- The [RC performance assessment](./docs/benchmarks/3.0.0-rc.1-analysis.md) records 8,505 samples on three engines, with Firefox performance unavailable on the reference Mac. These remain RC measurements. The owner requested promotion without repeating benchmarks; no exact stable performance or global speed claim is made.

## [2.2.10] - 2026-09-24

Stable **`2.2.10`**: Advance Vacuum shows fan speed again on newer Roborock robots that expose a `cleaning_mode` select beside `fan_speed_list`.

### Fixed

- Newer Roborock integrations expose `select.*_cleaning_mode` for vac/mop combo modes. Advance Vacuum was treating that select as suction and never falling back to the vacuum entity `fan_speed_list`, so the Vacuum and Mop panel hid fan speed. Suction now prefers real fan-speed selects or `fan_speed_list`, mop intensity prefers `water_box_mode` / water-level helpers, and mop route stays on `mop_mode`.

### Validation

- Node regression with a fake newer Roborock home (`vacuum.shiro_the_2nd` plus `cleaning_mode`, `water_box_mode`, and `mop_mode` selects) asserting Vacuum and Mop panel fan-speed options come from `fan_speed_list`.

Per-build notes for **`2.2.10-beta.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [2.2.9] - 2026-09-15

Stable **`2.2.9`**: Vacuum and Advance Vacuum keep commands on the configured robot when sibling entity ids share a prefix.

### Fixed

- Advance Vacuum dock buttons and dock settings stay on the configured vacuum instead of scanning every `button.*` / `select.*` globally and pressing another robot's empty, wash or dry helper.
- Advance Vacuum room/activity auto-detect ignores a longer sibling such as `vacuum.roborock_s8_pro` when the card is bound to `vacuum.roborock_s8`, so a docked S8 no longer inherits the Pro's cleaning state and sends `pause` instead of the selected rooms.
- Advance Vacuum suction, mop and mop-mode selects own only helpers that share `device_id` or are not claimed by a longer sibling vacuum id.
- Vacuum Card mop, suction, status, error and pause discovery use the same ownership rule, and the unscoped Roborock error fallback only runs on single-vacuum homes.

### Changed

- CI pins CodeQL init and analyze together at `4.38.0`, pnpm/action-setup at `6.1.0`, and `@playwright/test` at `1.63.0`.

### Validation

- Node regressions cover two-robot dock routing, S8 vs S8 Pro substring collisions, device-id matches, single-vacuum unscoped helpers, room start vs sibling activity, and Vacuum Card mop/pause routing.
- The complete Node suite now contains **481** tests.

Per-build notes for **`2.2.9-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [2.2.8] - 2026-09-02

Stable **`2.2.8`**: GitHub releases ship only `nodalia-cards.js`, so HACS and GitHub count the same plugin file as other Dashboard cards, and the README badge shows all-time downloads.

### Changed

- GitHub releases attach only `nodalia-cards.js`. License, README, changelog and provenance files stay in the tagged repository for HACS `content_in_root` installs instead of competing as extra downloadable assets.
- The README downloads badge sums every GitHub release of `nodalia-cards.js`, so HACS information is not limited to the latest tag.

### Validation

- Release metadata now distinguishes repository provenance files from the single uploaded GitHub asset.
- The complete Node suite now contains **470** tests.

## [2.2.7] - 2026-09-02

Stable **`2.2.7`** hotfix: Graph Card's unavailable badge sits on the corner of the header icon like other cards, and the question-mark glyph stays inside the orange chip.

### Fixed

- Graph Card's orange unavailable badge sits on the top-right corner of the 38px header icon, matching Entity Card, instead of being inset on the circular face.
- The unavailable question-mark glyph is optically centered and clipped so it no longer overflows the orange chip from below.

### Validation

- Node and Chromium regressions now require corner placement and keep the help glyph inside the orange chip.
- The complete Node suite now contains **470** tests.

## [2.2.6] - 2026-09-02

Stable **`2.2.6`**: Navigation Bar media-player editing stays reliable in the visual editor, Graph Card keeps its unavailable question mark inside the header icon, and orange unavailable badges use a consistent white glyph.

### Fixed

- Navigation Bar's visual editor keeps newly added media-player rows through Home Assistant config feedback, so the third player and every later player can be selected normally.
- Replacing an existing Navigation Bar player no longer dies on entity-picker blur, so another media player, a light or an input_select can be chosen without editing YAML.
- Graph Card's orange unavailable chip stays inside the 38px header icon, with the question-mark glyph clipped at 11px instead of inheriting the header icon size.
- Entity Card clips the animated inline select panel with the same rounded geometry as its painted surface.
- Every orange unavailable indicator now forces its question-mark glyph to white across Alarm, Gauge, Climate, Cover, Entity, Fan, Fav, Graph, Humidifier, Insignia, Light, Media Player, Person, Power Flow, Vacuum and Weather cards.

### Validation

- Node and Chromium regressions cover Navigation Bar player add/replace, Graph badge containment and the Entity select-panel clip.
- The complete Node suite now contains **470** tests.

Per-build notes for **`2.2.6-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [2.2.5] - 2026-08-31

Stable **`2.2.5`** hotfix: Graph Card's visual editor now keeps newly added series visible while their statistics entity is selected.

### Fixed

- Graph Card's visual editor keeps a newly added empty series visible long enough to select its statistics entity instead of removing the row during config normalization.
- Home Assistant's immediate `config-changed` feedback no longer collapses an incomplete editor row; runtime rendering still ignores incomplete series safely.

### Validation

- Added a behavioral Node regression for add, config feedback and entity selection, plus a real Chromium visual-editor regression.
- The complete Node suite now contains **466** tests.

## [2.2.4] - 2026-08-31

Stable **`2.2.4`** hotfix: Vacuum Card auto-discovery now follows each Home Assistant state snapshot, so helper entities that register after the vacuum are picked up without reloading the dashboard.

### Fixed

- Vacuum Card rebuilds its related-entity catalog once per `hass` snapshot while continuing to share that scan across battery, error, room-mapping and suction/mop lookups.
- Late-arriving `sensor.*` and `select.*` helpers now invalidate the render signature and restore room cleaning and mode controls on already-mounted cards.

### Validation

- Added a behavioral regression covering helpers absent from the first snapshot and present in the second, including the one-scan-per-snapshot cache contract.
- The complete Node suite now contains **465** tests.

## [2.2.3] - 2026-08-30

Stable **`2.2.3`**: complete translation parity across every runtime and visual-editor catalog, plus purpose-built circular Cover controls and compact unavailable badges across device cards.

### Highlights

- **Complete localization:** all runtime and editor catalogs now stay synchronized across English, German, Greek, Spanish, French, Italian, Dutch, Norwegian, Portuguese, Romanian, Russian and Chinese.
- **Native Cover controls:** the circular Cover layout replaces redundant position `−` / `+` buttons with dedicated open, stop and close commands below the dial.
- **Consistent unavailable state:** Cover, Fan and Humidifier keep the question mark at 11px inside the shared 18px status badge in circular layouts.

### Changed

- Cover's lower circular control row uses three 50px Nodalia glass buttons, respects automatic vertical/horizontal arrow selection and highlights stop while the cover is moving.
- The interactive position dial remains the single direct position control; compact layout sliders and its alternate open/stop/close view remain unchanged.
- Validation now includes an offline translated-value audit in addition to catalog shape and placeholder checks.

### Fixed

- Cover's entity selector and position-chip, tilt-chip, position-slider, tilt-slider and stop-button options no longer bypass the editor catalog with English literals.
- Calendar's remaining English `Title` field now uses the shared translated title label.
- Added 1,158 missing editor translations and 24 runtime keys across the supported locale set, including the previously incomplete Norwegian editor catalog.
- Power Flow defaults, Cover/Climate/Humidifier accessibility labels and Advance Vacuum map controls no longer fall back to embedded English or Spanish text.
- Circular device selectors now target only the main glyph, preventing them from enlarging the nested unavailable badge icon in Cover, Fan and Humidifier.

### Security and validation

- Strict service allowlists, sanitized navigation URLs and configuration-path hardening remain enabled by default.
- All 1,419 editor keys are synchronized across 12 locales; runtime and editor audits report zero untranslated gaps across all 11 translated locales.
- **464** Node regressions and **34** Chromium browser, editor and accessibility checks gate the stable bundle, including rendered Cover editor checks in every language and computed-style coverage for all three circular unavailable badges.

Per-build notes for **`2.2.3-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [2.2.2] - 2026-08-28

Stable **`2.2.2`**: contrast-safe Alarm Panel tinting and a bundle-wide render audit that removes repeated hot-path serialization and prevents stale helper, attribute, locale and zone output.

### Highlights

- **Alarm contrast:** active Alarm Panel icons and tinted state/PIN chips use the shared Light-style contrast resolver in light and dark themes while preserving explicit custom icon colors.
- **Reliable live updates:** News, Circular Gauge, Alarm Panel, Person and Vacuum now repaint when the exact helper, attribute, locale or zone data they display changes without a primary state-string change.
- **Lower dashboard overhead:** Camera serializes static stream/action configuration once, and Vacuum discovers all related helper entities in one cached catalog pass instead of repeating full entity scans.

### Performance

- Camera Card precomputes one static stamp for stream and action configuration in `setConfig` rather than running four `JSON.stringify` operations on every Home Assistant state event.
- Vacuum Card resolves its state, error, battery, room mapping and suction/mop select helpers in one cached entity-catalog pass per configuration.
- Additional render-signature fields remain compact and limited to values actually consumed by Gauge, Alarm, Person and Vacuum.

### Fixed

- Alarm Panel applies theme-aware contrast to the active main glyph, state chip and PIN-error chip.
- News Card observes the current Home Assistant snapshot before helper-backed article-history loading or persistence.
- Circular Gauge refreshes for `native_value`, inferred min/max inputs, device class and locale changes.
- Alarm Panel refreshes customized friendly names and translated labels without requiring an alarm-state transition.
- Person Card refreshes local pictures, translated labels and zone names, and retries zone matching after an earlier miss.
- Vacuum Card refreshes status, battery, room mapping and suction/mop controls when their auxiliary sensors or select entities change, with discovery evaluated against the current snapshot.

### Security and validation

- Strict service allowlists, sanitized navigation URLs and configuration-path hardening remain enabled by default.
- **461** Node regressions, **26** Chromium interaction/accessibility checks, HACS artifact validation, build provenance and SBOM generation gate the stable bundle.

Per-build notes for **`2.2.2-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [2.2.1] - 2026-08-26

Stable **`2.2.1`**: Entity/Fav Light-parity icon bubbles, edge-to-edge Graph plots, circular Cover position safety without a reported position, and curated stable release notes — shipped as one self-contained HACS bundle.

### Highlights

- **Icon bubble parity:** Entity and Fav match Light/Humidifier neutral bubbles (38px / 50px mobile), including light-theme legacy migration and centered Fav icon-only layout with contrast-aware active glyphs.
- **Graph surfaces:** plot chrome stays for sizing while the chart flows edge to edge with color-matched under-line gradients.
- **Cover safety:** circular − / + and dial drag only command a position for settled open/closed or a reported `current_position`, so MQTT covers without feedback no longer reverse while opening or closing.
- **Release notes:** stable GitHub releases publish curated `CHANGELOG.md` guidance; prereleases keep generated notes.

### Changed

- Graph Card keeps its plot wrapper for sizing and interaction but removes the visible glass panel so each series and under-fill can run edge to edge.
- Graph Card restores the primary value as clean typography and keeps the glass header/legend.
- Stable GitHub releases publish the matching `CHANGELOG.md` section with HACS update, cache, integrity and support guidance.

### Fixed

- Entity and Fav migrate historical white/`8%` icon backgrounds to the shared 6% neutral surface used by Light and Humidifier.
- Fav icon-only keeps a centered 38px bubble; inline mobile cards keep the shared 50px responsive bubble.
- Vacuum applies shared contrast-aware tint to its main glyph across cleaning, returning, maintenance and error states.
- Circular Cover no longer treats `opening` / `closing` as fully open when `current_position` is missing, so step and dial gestures do not reverse a moving blind.
- Browser expansion samples fall back to interpolated `max-height` when WebKit reports zero layout height during Fan/Humidifier control animations.

### Security and validation

- Strict service allowlists, sanitized navigation URLs and configuration path hardening remain default.
- **454** Node tests, Chromium/WebKit/iPhone Playwright regressions, HACS validation and CodeQL scanning gate the stable bundle.

Per-build notes for **`2.2.1-alpha.*`** and **`2.2.1-beta.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [2.2.0] - 2026-08-24

Stable **`2.2.0`**: unified compact and circular device layouts, interactive dials with Climate-parity drag feedback, denser Entity battery/network overviews, and hardened notification failover — shipped as one self-contained HACS bundle.

### Highlights

- **Unified device layouts:** Fan, Humidifier, Cover and Climate share compact horizontal and circular surfaces with aligned padding, hero, chips, sliders, glass dials and step controls.
- **Interactive circular dials:** drag the 270° value ring, use isolated `−` / `+` steps, feel step haptics and see the dial expand with glow while dragging — including Cover position control.
- **Entity overviews:** battery and network layouts use inline insight chips, ring gauges, level tracks and bubble icon contrast so header and row icons stay readable on accent-tinted glass.
- **Engine resilience:** notification failover activates only after a confirmed Engine command miss, avoiding duplicate mobile alerts while preserving foreground suppression.
- **Official HACS catalogue:** Dashboard installs use `/hacsfiles/nodalia-cards/nodalia-cards.js` as the single generated runtime.

### Added

- Fan, Humidifier and Cover optional `layout: circular`; Climate optional `layout: compact`, all selectable in visual editors.
- Entity Card battery and network overview layouts with multi-entity gauges, status chips and per-metric actions.
- Stepped selection haptics on Fan, Humidifier, Cover, Climate, Light and Humidifier circular/linear controls.
- Climate compact two-hour hold with Nodalia glass styling.

### Changed

- Media Player keeps the selected player by entity; Navigation Bar persists secondary player picker changes.
- GitHub releases ship one bundle (`nodalia-cards.js`) instead of redundant full-bundle copies.
- CodeQL `init` and `analyze` stay pinned together on `4.37.8`.

### Fixed

- Fan and Humidifier clear optimistic drafts once Home Assistant confirms the value.
- Disconnecting mid-drag clears active dial/slider state across Fan, Humidifier, Cover and Climate.
- Climate Engine override chips queue re-render during dial or schedule drag.
- Circular dial open-arc hits keep the previous value; PointerEvent browsers skip duplicate mouse listeners.
- Cover circular steps and drag work when `current_position` is missing; step haptics fire during dial drag.
- Entity overview render signatures hash only battery/network keys needed for updates.
- Light, Fan and Humidifier control expansion animates `max-height` for reliable WebKit sampling.
- Transient Engine timeouts no longer reactivate legacy notification packages.

### Security and validation

- Strict service allowlists, sanitized navigation URLs and configuration path hardening remain default.
- **444** Node tests, Chromium/WebKit/iPhone Playwright regressions, HACS validation and CodeQL scanning gate the stable bundle.

Per-build notes for **`2.2.0-alpha.*`** and **`2.2.0-rc.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [2.1.2] - 2026-08-09

Stable **`2.1.2`** completes the Gecko surface-stability cycle and hardens the optional Nodalia Cards Engine bridge without changing card YAML or the HACS Dashboard resource.

### Fixed

- **Cross-browser card surfaces:** Weather, Calendar, Navigation and Entity cards no longer show hairline seams, edge fringes or dropped tint layers in Firefox, Zen or WebKit. Shared surface composition keeps glaze, ambient tint and clipping aligned without browser-specific CSS forks.
- **Entity Card:** the select picker keeps its rounded top corners while opening, and icon/entrance motion remains reliable after same-turn Lovelace re-renders.
- **Notifications Card:** notification items and the empty state share the Nodalia family corner radius, with visual presets and legacy radius migration.
- **Climate Card / Engine holds:** `heat_cool` entities now send `target_temp_low` and `target_temp_high` during a two-hour hold and omit the midpoint `temperature`, preserving the thermostat's comfort band.
- **Notifications / Engine inbox:** cross-device dismissals now match foreground comfort and humidity alert ids, accept native `kind:entity` identities without a third segment, and cover door, window, motion, vacuum, rain, media and outdoor alert kinds.

### Changed

- Compatibility loaders keep `2.1.1` and `2.1.2-alpha.5` available alongside `2.1.2`.

### Documentation

- Add a direct HACS installation button for the optional Nodalia Cards Engine to the main repository and advanced guides.
- Clarify the Cards `2.1.2` / Engine `2.0.0` compatibility baseline, update and migration paths, support boundaries, dual-range hold behaviour and shared dismissal semantics.

### Validation

- Add executable regressions for dual-range Engine holds and inbox identity matching, rebuild the HACS and compatibility loaders, and validate the complete Node test suite and bundle.

## [2.1.1] - 2026-08-04

### Fixed

- **Climate Card:** automatic Sections height reserves space for Engine override chips so the +/- step controls are no longer clipped.

### Changed

- Compatibility loaders keep `2.0.5` and `2.1.0` available alongside `2.1.1`.

## [2.1.0] - 2026-08-04

### Added

- **Engine-native editor mode.** The Notifications and Climate editors query the Engine on load and show an "Engine active" banner with its version and privacy-safe health counters (`profiles · schedules · inbox`). While the Engine owns a feature its legacy webhook and `input_text` helper fields are hidden; when the Engine is absent or offline those fields reappear with an explanatory hint.
- **Climate live overrides.** With `climate_overrides` available and a stored schedule, the Climate Card shows compact chips next to the schedule controls to hold the current setpoint for two hours or resume the weekly schedule, plus the override expiry time.
- **Notification inbox sync.** After a successful background profile sync the card pulls the Engine inbox (`nodalia/notifications/inbox/list`) and applies its dismissed entries, so dismissals made on another device are honoured here.

### Changed

- **Backend bridge speaks API v2.** `nodalia-backend.js` negotiates `api_version: 2`, passes the server `health` object through `status()`, and adds `getEditorEngineStatus`, `listNotificationProfiles`, `listNotificationInbox`, `clearNotificationInbox`, `listClimateSchedules`, `setClimateOverride` and `clearClimateOverride`.
- Compatibility loaders keep `2.0.4` and `2.0.5` available alongside `2.1.0`.

### Validation

- Extends the backend bridge tests for API v2 negotiation, the new commands and the editor status summary, and adds source-level contracts for Engine mode in both editors and the Climate override chips.

## [2.0.5] - 2026-08-04

### Fixed

- **Camera Card:** quarantine failed snapshot tokens per entity in a Map so a live bad `access_token` cannot leave quarantine when the failed-URL set is capped, closing the Bugbot finding that could reintroduce HA IP bans.

### Changed

- Compatibility loaders keep `2.0.3` and `2.0.4` available alongside `2.0.5`.

## [2.0.4] - 2026-08-04

### Fixed

- **Camera Card:** snapshot previews always use the live `access_token` and never request `/api/camera_proxy` without one. Failed tokens are quarantined so HA 2026.6+ no longer treats repeated stale snapshot retries as login failures that IP-ban the browser.

### Changed

- Compatibility loaders keep `2.0.2` and `2.0.3` available alongside `2.0.4`.

## [2.0.3] - 2026-08-04

### Fixed

- **Notifications security:** `allow_webhooks_for_non_admin` is preserved when normalizing security config, so non-admin webhook opt-in no longer resets silently.
- **CI / CodeQL:** `github/codeql-action` init and analyze stay on the same pin (`4.37.4`) to avoid version-mismatch failures.

### Changed

- Dependency bumps: `@playwright/test` 1.62.1 and `actions/attest` 4.2.1.
- Compatibility loaders keep `2.0.1` and `2.0.2` available alongside `2.0.3`.

### Validation

- Adds architecture and high-severity regressions covering webhook opt-in preservation through Notifications Card security normalization.

## [2.0.2] - 2026-08-04

### Added

- **Nodalia Cards Engine bridge:** capability detection, API version ranges, status limits cache and WebSocket helpers for external notification alerts and immediate Climate schedule application.
- **Notifications / Climate:** use the expanded Engine bridge when the optional integration exposes the matching capabilities.

### Changed

- Compatibility loaders keep `2.0.0` and `2.0.1` available alongside `2.0.2`.

### Validation

- Extends backend bridge unit coverage for capability negotiation, external alerts and schedule apply commands.

## [2.0.1] - 2026-08-02

### Fixed

- **Camera Card editor:** saving an unrelated visual option no longer converts inherited card-level `tap_action` settings into frozen per-camera overrides. Global navigation, more-info, URL and service actions remain inherited until a camera receives a genuinely different action.
- **Camera Card compatibility:** an explicitly configured legacy `tap_action: auto` continues to open Home Assistant more-info, while the unconfigured/default camera tap still opens Nodalia's live popup.

### Validation

- Adds unit and Chromium/WebKit regressions for inherited global action serialization, distinct per-camera overrides and legacy `auto` behavior.

## [2.0.0] - 2026-08-02

Stable **`2.0.0`** consolidates the full 24-card Nodalia suite as an independent HACS Dashboard plugin, with cohesive visual editors, mobile-first interactions and a hardened self-contained release bundle.

### Highlights

- **Complete visual family:** all supported cards share the Nodalia surface, spacing, tint, chip, popup, animation and interaction language while retaining card-specific controls.
- **Camera experience:** up to four cameras can share a mosaic, each opening its own Nodalia live popup with Home Assistant, native Frigate go2rtc, direct go2rtc or iframe providers.
- **Optional advanced backend:** Nodalia Cards remains fully usable on its own; the separate Nodalia Cards Engine integration can add native background notifications and climate schedule storage without forcing a plugin migration.
- **Home Assistant integration:** visual editors, entity-first card suggestions, native entity icons, Sections grid metadata and standard Lovelace action formats are supported throughout the suite.

### Added

- **Camera Card:** independent tap actions for every configured camera. The default opens that camera's Nodalia live view; more-info, navigation, URL, service and disabled actions are available as overrides.
- **Advanced Vacuum:** broader Roborock, Dreame, Xiaomi, Ecovacs, Valetudo and Home Assistant area compatibility, with live room highlighting and safeguards against accidental whole-house cleaning.
- **Person, Favourites and Scenes:** standard tap actions, entity-native icon inheritance, cohesive active tinting and a dedicated single-scene presentation.
- **Release integrity:** deterministic checksums, CycloneDX SBOM, build provenance attestations, explicit MIT license assets and bounded compatibility loaders.

### Fixed

- **Camera Card:** navigation uses Home Assistant SPA routing across camera previews, mobile fullscreen recovery preserves video after orientation changes, and startup recovery no longer causes go2rtc reconnect storms.
- **Notifications:** foreground delivery, queued policy revalidation, quiet-hour boundaries, presence tracking and shared dismissal invalidation no longer produce stale, duplicate or unwanted mobile pushes.
- **Controls and rendering:** built-in Vacuum actions bypass user-service allowlists, navigation volume updates avoid remount flashes, selector bubbles finish their bounce without blinking and pointer focus outlines no longer remain stuck.
- **Mobile and Safari:** iPhone/WebKit card visibility, camera audio negotiation, popup orientation changes and responsive editor layouts are covered by browser regressions.

### Changed

- **Camera Card editor:** replaces generic card/icon wording with camera-specific interaction controls and keeps legacy global `tap_action` configurations compatible.
- **Documentation:** aligns installation, release channels, roadmap, translations, architecture and historical guidance with stable `2.0.0`.
- **Repository automation:** update JavaScript Actions to their Node 24 generations with immutable commit pins, scan `beta` with CodeQL, and make issue release guidance aware of alpha, beta, RC and stable versions.
- **Issue intake:** synchronize all issue forms with the 24-card bundle, remove the retired Battery Card option and add Norwegian to translation reports.
- **Contributor toolchain:** update the pinned pnpm and Playwright patch releases while continuing to test the minimum supported Node 22 runtime.

### Security and validation

- Configurable service actions default to strict allowlists, action URLs and navigation paths are sanitized, editor configuration paths reject prototype manipulation and iframe providers remain sandboxed.
- The stable bundle passes the complete Node regression suite, Chromium and WebKit/iPhone interaction tests, accessibility checks, HACS validation and CodeQL scanning.

## [1.3.5] - 2026-07-03

Stable **`1.3.5`** release. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.3.5.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **Notifications Card:** per-entity, smart-alert, and custom-notification mobile push policy controls are available in the visual editor, so noisy alerts can stay visible in the card without pushing to mobile.
- **Editor polish:** Lovelace visual editors no longer drift into empty bottom space, while tall card previews remain scrollable inside the preview pane.
- **1.3.x polish carried forward:** calendar/weather month-boundary fixes, navigation media title flow, Light Card icon tinting, Weather icon contrast, and Graph mobile chip shadow fixes are included in the stable bundle.

### Added

- **`notifications`:** visual editor controls for individual mobile notification policy on smart entity overrides, smart alerts, and custom notifications.

### Fixed

- **`editor`:** shared Lovelace editor layout fix walks Home Assistant shadow roots, clamps real dialog scroll ancestors, contains preview-pane overscroll, preserves tall preview scrolling, and softens the bottom-edge correction.
- **`calendar`:** empty expanded calendar views keep showing day/week/month layouts, and weather badges handle next-month forecast dates correctly.
- **`notifications`:** background mobile delivery avoids foreground duplicates, threshold spam, malformed placeholder text, and preserves package-side filtering.
- **`weather`:** condition and metric icons stay contrast-safe on tinted cards.
- **`navigation`:** media player titles ellipsize before the playing chip on mobile.
- **`light`:** icons tint from the current light color with contrast-safe mixing.
- **`graph`:** mobile legend chips avoid clipped iOS/Safari shadows.

### Changed

- **Release metadata:** promote **`1.3.5-alpha.*`** (alpha.1-alpha.10) to stable **`1.3.5`**.
- **Bundle:** versioned HACS entrypoint **`nodalia-cards-1.3.5.js`**; optional split **`nodalia-cards-core-1.3.5.js`** + **`nodalia-cards-suite-1.3.5.js`**.
- **Tests:** regression suite remains at **208** tests, including editor scroll containment, preview-pane scroll restoration, calendar forecast mapping, and Notifications background delivery.

Per-alpha notes for **`1.3.5-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [1.3.4] - 2026-06-29

Stable **`1.3.4`** release. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.3.4.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Fixed

- **`calendar`:** month-view weather badges no longer reinterpret next-month forecast keys as current-month days, and past days in the current month no longer show forecast badges.

### Changed

- **Release metadata:** promote **`1.3.4-alpha.1`** to stable **`1.3.4`**.
- **Bundle:** versioned HACS entrypoint **`nodalia-cards-1.3.4.js`**; optional split **`nodalia-cards-core-1.3.4.js`** + **`nodalia-cards-suite-1.3.4.js`**.
- **HACS:** added the official HACS validation workflow for plugin/default-store readiness.
- **Tests:** regression suite remains at **208** tests, including the calendar forecast month-boundary guard.

Per-alpha notes for **`1.3.4-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [1.3.3] - 2026-06-29

Stable **`1.3.3`** release. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.3.3.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **Notifications Card:** background mobile push delivery no longer duplicates foreground card pushes, avoids heat/level notification spam, and keeps smart-message placeholders readable in package-driven notifications.
- **Calendar Card:** expanded popups keep showing useful day/week/month-style views even when there are no scheduled events.
- **Navigation Bar / Light Card:** mobile media titles no longer overlap the playing chip, and Light Card icons now tint from the current light color with contrast-safe mixing.

### Fixed

- **`notifications`:** foreground mobile delivery is disabled while `background_mobile.enabled` is true, preventing duplicate mobile pushes.
- **`examples`:** background mobile package only sends threshold alerts when values cross into the alert range, reuses parsed numeric state variables, uses Spanish default package titles, and normalizes common placeholders such as **`{fan}`**.
- **`notifications`:** background webhook payload reads thresholds defensively.
- **`weather`:** condition icon color handling guards malformed style objects.
- **`calendar`:** expanded popups keep rendering the selected range view when there are no events, with empty day placeholders instead of a full-popup no-events message.
- **`navigation`:** media player status chips live in the title row so long track titles ellipsize before the chip on mobile.
- **`light`:** default on-state icons use a contrast-safe mix of the current light color and theme text color.

### Changed

- **Release metadata:** promote **`1.3.3-alpha.*`** (alpha.1-alpha.4) to stable **`1.3.3`**.
- **Bundle:** versioned HACS entrypoint **`nodalia-cards-1.3.3.js`**; optional split **`nodalia-cards-core-1.3.3.js`** + **`nodalia-cards-suite-1.3.3.js`**.
- **Tests:** regression suite expanded to **208** tests covering background mobile delivery, calendar empty expanded views, navigation media title flow, and Light Card icon tinting.

Per-alpha notes for **`1.3.3-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [1.3.2] - 2026-06-28

Stable **`1.3.2`** release. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.3.2.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **Notifications Card:** background mobile push sync is more reliable, with editor controls for webhook setup, indoor/outdoor comfort separation, presence-gated hot-room suggestions, configurable info-level delivery, and a Home Assistant package that filters noisy `state_changed` events before pushing.
- **Weather Card:** condition and metric icons keep their recognizable colors while improving contrast on tinted light cards.
- **Graph Card:** unavailable badges and mobile legend chips avoid clipped/incorrect icon and shadow artifacts.

### Added

- **`notifications`:** visual editor controls for background mobile webhook sync.
- **`notifications`:** visual editor separates indoor temperature/humidity sensors from outdoor temperature/humidity sensors.
- **`notifications`:** hot-room fan/cooling recommendations can be gated by same-room presence sensors.

### Fixed

- **`examples`:** background mobile package supports larger synced configs, accepts numeric strings with `%`, ignores attribute-only changes, filters watched entities before push handling, respects `mobile: off`, and uses the modern `notify.send_message` payload shape for notify entities.
- **`notifications`:** background webhook sync stays pending until the card is connected and Home Assistant is available, and saving editor config forces a sync attempt.
- **`notifications`:** low-level alerts such as ink at `10%` match correctly in the background package.
- **`weather`:** forecast, condition, humidity, wind, and pressure icons/chips keep readable accent colors on sunny/light-tinted cards.
- **`graph`:** unavailable entity badges keep the help icon centered inside the orange circle and use dark glyph contrast.
- **`graph`:** mobile legend chips avoid the iOS/Safari clipped shadow rectangle in horizontal scroll rails.
- **`fan` / `humidifier` / `cover`:** slider-side action button shadows are no longer clipped while controls are open.

### Changed

- **`notifications`:** mobile notification minimum severity labels `info` as “Everything, including info” in the visual editor.
- **Release metadata:** promote **`1.3.2-alpha.*`** (alpha.1-alpha.11) to stable **`1.3.2`**.
- **Bundle:** versioned HACS entrypoint **`nodalia-cards-1.3.2.js`**; optional split **`nodalia-cards-core-1.3.2.js`** + **`nodalia-cards-suite-1.3.2.js`**.
- **Tests:** regression suite expanded to **206** tests covering Notifications background mobile delivery, Weather icon contrast, Graph mobile chip shadows, and the related release metadata.

Per-alpha notes for **`1.3.2-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [1.3.1] - 2026-06-27

Stable **`1.3.1`** release. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.3.1.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **Entity Card:** `select` / `input_select` pickers are more reliable, more compact, and cleaner visually, with no visible header/chevron when expanded.
- **Notifications Card:** optional background mobile webhook sync lets a fixed Home Assistant package follow the entities and triggers configured in the card.
- **State labels:** Entity Card state chips prefer Home Assistant display formatting before Nodalia fallback dictionaries, so integration-localized enum states can render correctly.

### Added

- **`notifications`:** optional `background_mobile` webhook sync for configured notification entities, thresholds, mobile targets, and entity override text.
- **`examples`:** `notifications-background-mobile-package.yaml` for server-side mobile push delivery driven by card-synced configuration.

### Fixed

- **`entity`:** inline `select` / `input_select` picker open/close no longer depends on render-signature changes, and stale animation callbacks are ignored across rapid taps.
- **`entity`:** picker flicker is reduced by avoiding content/icon press bounce for picker-only taps and removing staggered option fade-ins.
- **`entity`:** compact select cards keep the same closed height as other compact Entity Cards by hiding the empty picker shell while closed.
- **`entity`:** open select pickers clip their animated shell to the rounded panel radius, avoiding square corner artifacts.
- **`entity`:** expanded select pickers show only the option list, without the visible “Choose option” header or chevron close button.
- **`entity`:** state chips prefer Home Assistant frontend display formatting and HA-provided display attributes before falling back to Nodalia's built-in state dictionary.

### Changed

- **Release metadata:** promote **`1.3.1-alpha.*`** (alpha.1–alpha.5) to stable **`1.3.1`**.
- **Bundle:** versioned HACS entrypoint **`nodalia-cards-1.3.1.js`**; optional split **`nodalia-cards-core-1.3.1.js`** + **`nodalia-cards-suite-1.3.1.js`**.
- **Tests:** regression suite expanded to **202** tests covering Entity Card select picker layout/display behavior and Notifications Card background sync.

Per-alpha notes for **`1.3.1-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [1.3.0] - 2026-06-25

Stable **`1.3.0`** release on **`main`**. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.3.0.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **News Card:** new editorial `custom:nodalia-news-card` with simple, compact, and magazine layouts, source filtering, safe URL handling, render-failure guards, and shared helper history for consistent headlines across clients.
- **Entity Card:** inline `select` / `input_select` picker with in-DOM open/close animations, immediate press haptics, entity pictures, improved Lovelace action normalization, and safer lock/cover domain services.
- **Climate:** Path-B-compatible schedule storage prefers compact **v1/v2** payloads when they fit `input_text`, preserving quarter-degree setpoints without forcing binary **v3** storage for smaller schedules.
- **Polish and stability:** Circular Gauge entrance animation, Power Flow home popup bubble, alarm PIN gating, media-player disconnect guards, deferred timer cleanup, and broad regression coverage.

### Added

- **`nodalia-news-card.js`:** News Card for Home Assistant entities that expose news items through attributes (`items`, `articles`, `entries`, `news`, or `headlines`), including magazine carousel mode.
- **`news`:** `history_helper` / `mirror_history_local` shared history support, plus examples for helper-backed and real feedreader headline history.
- **Docs / examples:** News Card docs and `examples/nodalia-news-real-package.yaml`.

### Fixed

- **`news`:** template-sensor JSON strings, unavailable/unknown sensors with cached items, missing entity loading, render exception fallback, source health, and carousel update regressions.
- **`entity`:** select picker flicker, clipped active tint, stale fallback timers, immediate haptic feedback, cover/lock toggle routing, Lovelace service `data` / `target` preservation, and missing-state empty shell styling.
- **`alarm_panel`:** visible PIN input requires manual entry, and manual PIN watchdog stays armed after resolved/no-op service calls until the alarm state changes.
- **`climate`:** Path B automation compatibility for setpoint schedules and pre-webhook detection of oversized helper payloads.
- **`cover` / `media_player`:** normalized tap/hold actions no longer fall through to toggles, and media-player tickers/renders do not restart while disconnected.
- **`circular_gauge`:** entrance dial animation uses one smooth progress arc instead of striped per-segment tint tweening.
- **`power_flow`:** home device popup summary bubble keeps the intended square aspect ratio.

### Changed

- **Release metadata:** promote **`1.3.0-alpha.*`** (alpha.1–alpha.17) to stable **`1.3.0`** on **`main`**.
- **Bundle:** versioned HACS entrypoint **`nodalia-cards-1.3.0.js`**; optional split **`nodalia-cards-core-1.3.0.js`** + **`nodalia-cards-suite-1.3.0.js`**.
- **Tests:** regression suite expanded to **201** tests covering News Card, Entity Card select picker/timers, climate storage, action routing, lifecycle guards, and release manifest coherence.

Per-alpha notes for **`1.3.0-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [1.2.1.1] - 2026-06-11

Stable **`1.2.1.1`** hotfix on **`main`**. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.2.1.1.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Fixed

- **`person`:** location subtitle (`Home` / `Away`, zones) follows the active HA language instead of hardcoded Spanish.
- **`entity`:** Lovelace `tap_action` objects (`{ action: "toggle" }`) parse correctly; cover tap toggles `open_cover` / `close_cover` (or `set_cover_position` 100/0); lock tap uses `lock.open` / `lock.lock` instead of `homeassistant.toggle`.
- **`entity` / `i18n`:** `language: "auto"` resolves from profile and document `lang` instead of stale `hass.language`.
- **`alarm-panel`:** Home/Away/Night arm when `code` or `code_entity` is configured; improved PIN flow and service dispatch.

### Changed

- **`utils`:** `coerceCardTapAction`, `applyCardTapActionField`, and `invokeHomeAssistantService` shared helpers for Lovelace actions and HA service calls.
- **Release metadata:** promote **`1.2.1.1-alpha.*`** (alpha.1–alpha.2) to stable **`1.2.1.1`** on **`main`**.
- **Bundle:** versioned HACS entrypoint **`nodalia-cards-1.2.1.1.js`**; optional split **`nodalia-cards-core-1.2.1.1.js`** + **`nodalia-cards-suite-1.2.1.1.js`**.

Per-alpha notes for **`1.2.1.1-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [1.2.1] - 2026-06-11

Stable **`1.2.1`** release on **`main`**. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.2.1.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **Stability pass:** lifecycle defer cleanup, `isConnected` guards on async paths, ResizeObserver and render-signature gates across device cards.
- **Security:** shared **`normalizeSecurityConfig`** rollout; strict service gates on vacuum/climate/media; non-mutating config merges on calendar, advance-vacuum, and device cards.
- **Performance:** `joinParts` / stamp caches on notifications, power-flow, person, insignia, fan, humidifier, weather, and more; graph hover DOM patch; optimistic UI gates on fan/humidifier/light.
- **i18n:** runtime and editor locale trees completed (12 languages); localized empty states; media browser and control aria-labels on navigation bar, media-player, fan, and humidifier.
- **Polish:** circular-gauge thumb orbit; person zone cache by `entity_id`; changelog date corrections.

### Added

- **`nodalia-utils.js`:** **`normalizeSecurityConfig`**, **`scheduleDeferTimer`** / **`clearDeferTimers`** on public API.
- **Runtime i18n:** **`mediaBrowser`**, **`fan.aria`**, **`humidifierCard.aria`**, **`mediaPlayerCard.aria`**, expanded **`common.aria`**; **`translateFanAria`**, **`translateHumidifierAria`**, **`translateMediaBrowserUi`**, **`translateMediaPlayerAria`** on **`NodaliaI18n`**.
- **Tests:** interaction regressions, lifecycle guards, security normalization, render-signature pilots (**149** tests).

### Fixed

- **Person card:** zone lookup cache stores **`entity_id`** instead of stale **`hass.states`** snapshots.
- **Device cards:** **`normalizeSecurityConfig`** fallback clones **`security`** instead of mutating incoming HA config references.
- **Calendar / notifications / power-flow / graph / media-player:** disconnect and post-**`await`** lifecycle guards.
- **Circular gauge:** thumb follows dial arc on value decrease and entrance animation.

### Changed

- **Release metadata:** promote **`1.2.1-alpha.*`** (alpha.1–alpha.8) to stable **`1.2.1`** on **`main`**.
- **Bundle:** versioned HACS entrypoint **`nodalia-cards-1.2.1.js`**; optional split **`nodalia-cards-core-1.2.1.js`** + **`nodalia-cards-suite-1.2.1.js`**.
- **`hacs.json`:** minimum Home Assistant **`2025.1.0`** (aligned with README).

Per-alpha notes for **`1.2.1-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [1.2.0] - 2026-06-06

Stable **`1.2.0`** release on **`main`**. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.2.0.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **Scenes Card:** new **`nodalia-scenes-card`** — grid/list layout, tap to activate scenes, visual editor, per-scene tint, launch feedback without dashboard scroll jumps.
- **Climate setpoint schedule:** weekly agenda composer (fullscreen overlay, drag/resize blocks), compact **`input_text`** storage (**v2** / **v3**), webhook sync with Path A (disk) and Path B (single automation) examples, WebSocket **`webhook/handle`** from Lovelace.
- **Power Flow Card:** home device breakdown popup (overlay + scrollable list), optional day/month **consumption chips**, native entity selectors in the visual editor.
- **Interaction & security:** slider-bubble taps no longer toggle light/fan/humidifier/cover; card-body tap restored; climate schedule webhooks default to **admin-only**; **`setByPath`** prototype-key guards across editors; visual editors reattach listeners on reconnect.
- **Polish:** entity pictures on device cards; i18n schedule strings (12 runtime locales); power-flow popup long device names; calendar weather forecast stale-run guard.

### Added

- **`nodalia-scenes-card.js`:** Lovelace card for **`scene.*`** entities with visual editor, haptics, and styles.
- **`nodalia-climate-card.js`:** **`setpoint_schedule_webhook`**, **`setpoint_schedule_helper`**, **`show_schedule_button`**, **`setpoint_schedule_week_starts_on`**, compact schedule storage helpers.
- **`nodalia-power-flow-card.js`:** **`show_home_device_popup`**, **`consumption_chips`**, individual device editor rows.
- **Examples / docs:** [`examples/climate-setpoint-schedule-*.yaml`](./examples/), [`docs/climate-setpoint-schedule.md`](./docs/climate-setpoint-schedule.md).
- **Tests:** climate schedule storage, webhook transport, interaction regressions (126 tests).

### Fixed

- **`nodalia-utils.js`:** **`postHomeAssistantWebhook`** prefers **`webhook/handle`** via **`hass.callWS`**; same-origin fallback when authenticated fetch fails.
- **`nodalia-climate-card.js`:** schedule save without live climate state; agenda scroll preserved on re-render; composer **`isConnected`** guard after async webhook; webhook admin gate aligned with calendar card.
- **`nodalia-light-card.js` / fan / humidifier / cover:** card-body toggle vs slider chrome; optimistic turn-on flush for queued slider changes.
- **`nodalia-power-flow-card.js`:** home popup layout for long device names; popup opens when individuals are hidden on the diagram.
- **`nodalia-entity-card.js` / `nodalia-fav-card.js`:** **`homeassistant.toggle`** for cover/lock; i18n reads **`localStorage.selectedLanguage`**.
- **`nodalia-calendar-card.js`:** weather forecast refresh respects **`refreshRunId`** (no stale overlay).
- **Editors:** duplicate shadow listeners removed from constructors; climate visual editor uses **`connectedCallback`** attach pattern.

### Changed

- **Release metadata:** promote **`1.2.0-alpha.*`** (alpha.21–alpha.61) to stable **`1.2.0`** on **`main`**.
- **Bundle:** versioned HACS entrypoint **`nodalia-cards-1.2.0.js`**; optional split **`nodalia-cards-core-1.2.0.js`** + **`nodalia-cards-suite-1.2.0.js`**.

Per-alpha notes for **`1.2.0-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

## [1.1.4] - 2026-05-23

### Fixed

- **`nodalia-media-player.js`:** the card editor keeps the player row when the `media_player` entity is cleared, so you can pick another entity on the same slot. Runtime still hides players without a valid entity.

Stable **`1.1.4`** patch release. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.1.4.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

## [1.1.3] - 2026-05-19
### Interaction Polish & Dashboard Performance

Stable **`1.1.3`** patch release. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.1.3.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **Fan / humidifier:** light-style optimistic power toggles, fluid expand/collapse on power on/off (slider fill/empty synced with controls), and no redundant `set hass` re-renders during active transitions.
- **Performance:** three audit passes — render-signature caches, resize/`set hass` short-circuits, tracked-entity stamp caches (notifications, power flow), and climate draft sync gating on busy dashboards.
- **Advance vacuum:** zone mode and map tools fixes; map overlays follow active cleaning session mode when the user stays on **All** or **Routines**.
- **Editors & guards:** Lovelace **`hui-warning`** / **`ha-alert`** for missing entities; collapsible **Tap actions** sections; **double-tap** on entity, fan, and weather cards; broader editor i18n.

### Added

- **`nodalia-utils.js`:** `renderLovelaceEntityGuardCardHtml`, `renderEditorCollapsibleSectionHeaderHtml`, `scheduleCardZoneTap` / `cancelCardZoneTap`.
- **`nodalia-entity-card.js` / `nodalia-fan-card.js` / `nodalia-weather-card.js`:** **`double_tap_action`** (and icon variants where applicable).
- **Visual editors:** collapsible tap/hold/double-tap sections across climate, weather, person, graph, power-flow, fav, circular gauge, and related cards.

### Fixed

- **`nodalia-advance-vacuum-card.js`:** manual **Zone** mode; shared cleaning session no longer clears selections while docked; map tools i18n; display mode follows active cleaning session on the map.
- **`nodalia-utils.js`:** entity guard waits for Home Assistant state hydration; accepts entities known via `hass.entities`.
- **`nodalia-fan-card.js` / `nodalia-humidifier-card.js`:** optimistic turn-on/off with visual settle; slider fill/empty animations; last-known on-state not stored at **0%** / **0** humidity; power-on expand no longer restarts on every `hass` tick.
- **`nodalia-humidifier-card.js` editor:** missing `</section>` after aux block.
- **`nodalia-notifications-card.js`:** empty-state copy; vacuum **`water_empty`** i18n; mobile notify only marks successful deliveries.
- **`nodalia-fan-card.js` / `nodalia-entity-card.js` / `nodalia-media-player.js`:** editor **Tap actions** toggle visibility.

### Changed

- **Bundle:** shared helpers only in **`nodalia-utils.js`** (standalone embed stripped from card sources in the HACS bundle).
- **Performance:** fan, humidifier, light, entity — skip optimistic sync and resize re-renders when signature unchanged; alarm/vacuum/fav/climate/power-flow/notifications/weather optimizations (see **`docs/performance-audit.md`**).
- **Editor i18n:** tap/hold/double-tap labels for climate, weather, light, entity (all locales).
- **Release metadata:** promote the **`1.1.3-alpha.*`** line to stable **`1.1.3`**.

Per-alpha notes for **`1.1.3-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

---

## [1.1.2] - 2026-05-15

Stable **`1.1.2`** patch release. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.1.2.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **Entity Card:** **`tap_action: navigate`** with **`navigation_path`** uses Home Assistant SPA navigation so person/detail subviews work in the Companion App (unlike **`tap_action: url`** with relative paths, which reloads or opens the system browser).
- **Cover Card:** cover controls follow the fan/light interaction model — no dashboard flicker on tap, slider-only pointer capture, and a dedicated compact transport lane at **6 columns** or less.
- **Light Card:** temperature slider track gradient direction is correct for **`color_temp`** (mired) lights.
- **Editors:** new cards and entity changes copy the entity **friendly name** into the **Name** field when it is still empty.

### Added

- **`nodalia-entity-card.js`:** **`tap_action: navigate`** and **`navigation_path`** (plus icon/hold variants) via `hass.navigate` → `history.pushState` + `location-changed` → `hass-navigate`.
- **`nodalia-fan-card.js` / `nodalia-humidifier-card.js` / `nodalia-entity-card.js`:** optimistic toggle state for instant tap feedback with HA confirmation fallback.

### Fixed

- **`nodalia-light-card.js`:** temperature slider track gradient for **`color_temp`** (mired) lights — cool on the left, warm on the right; **`color_temp_kelvin`** keeps warm→cool left→right.
- **`nodalia-cover-card.js`:** fan-style pointer handling (slider-only capture, no `button.blur()` or scroll-restore helpers) so the dashboard no longer flashes when tapping controls.
- **`nodalia-cover-card.js`:** suppress focus/scroll nudges on cover services and slider commits on bottom-of-dashboard layouts.
- **`nodalia-fan-card.js` / `nodalia-humidifier-card.js`:** power/control expansion animations no longer restart visibly after fast optimistic toggles.
- **`nodalia-weather-card.js`:** forecast chart popups use an opaque theme-safe surface so cards below no longer show through.
- **`nodalia-light-card.js`:** quick color-temperature preset labels use runtime i18n instead of hardcoded strings.

### Changed

- **`nodalia-utils.js`:** **`applyDefaultConfigNameFromEntity`** fills the visual editor **Name** field from the entity friendly name when empty or still matching the previous entity label.
- **`nodalia-cover-card.js`:** render signature no longer stringifies the full config object (fewer unnecessary re-renders).
- **`README.md`:** Buy Me a Coffee badge placement; removed duplicate donation links and PayPal entry.
- **Release metadata:** promote the **`1.1.2`** line from prerelease to stable **`1.1.2`**.

Per-alpha notes for **`1.1.2-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

---

## [1.1.1] - 2026-05-15

Stable **`1.1.1`** patch release. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.1.1.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **Cover Card:** refined the post-`1.1.0` interaction model so cover controls, card/icon taps, slider commits, and compact layouts behave closer to the Fan and Light cards, with fewer focus/scroll side effects on mobile and bottom-of-dashboard views.
- **Power Flow Card:** hardened animated flow rendering so dots start on the drawn connector, follow normalized SVG paths, and avoid corner flashes or forced layout reflows.
- **Light Card:** added quick color and temperature preset rows with visual-editor support.
- **Hold actions:** cards with long-press support now default to Home Assistant **more-info**, making body/icon hold behavior more useful out of the box.

### Added

- **`nodalia-light-card.js`:** optional quick **temperature** and **color** preset chip rows with slider/mode controls.
- **`nodalia-light-card.js` editor:** up to **four** configurable color presets with label and color picker fields, including editor translations in **`i18n/editor/*`** and the embedded editor catalog.

### Fixed

- **`nodalia-cover-card.js`:** remove the remaining cover-only scroll anchoring/focus workarounds, `overflow-anchor` overrides, `touch-action: manipulation`, and forced `tabindex="-1"` controls so cover interactions follow the same browser event path as fan/light cards.
- **`nodalia-cover-card.js`:** polish open / stop / close, card body, icon, and slider interactions across the alpha line so taps no longer steal focus or nudge dashboard scroll while still allowing normal page scrolling.
- **`nodalia-cover-card.js`:** prevent narrow dashboard layouts from overlapping the open / stop / close transport with the view-toggle button by using a dedicated compact lane at **6 columns** or less.
- **`nodalia-power-flow-card.js`:** keep simple-layout and SVG flow dots hidden until their motion path is ready, preventing flashes in the card corner on first dashboard navigation or animation resume.
- **`nodalia-power-flow-card.js`:** normalize SVG **`animateMotion`** paths relative to connector start points so animated dots travel on the drawn line instead of along the card edge.
- **`nodalia-power-flow-card.js`:** make SVG motion-path normalization handle the standard SVG path command set (`M/L/H/V/C/S/Q/T/A/Z`, relative and absolute) and compact arc flags, preventing parser desynchronization on optimized paths.
- **`nodalia-utils.js`:** long-press / **`hold_action`** gestures no longer stop working after repeated use when Home Assistant modals stop event bubbling.

### Changed

- **Hold actions:** **`nodalia-light-card`**, **`nodalia-fan-card`**, **`nodalia-entity-card`**, **`nodalia-humidifier-card`**, **`nodalia-cover-card`**, **`nodalia-insignia-card`**, and **`nodalia-vacuum-card`** now default **`hold_action`** to **more-info** instead of **none**.
- **`nodalia-cover-card.js`:** when position or tilt sliders are shown, the main control row follows the Fan/Light card slider-row pattern with a right-side toggle between slider and arrow-control views.
- **`nodalia-cover-card.js`:** open / stop / close actions use a centered pill transport treatment, with compact grid behavior for narrow stacks.
- **`nodalia-light-card.js`:** brightness / temperature / color quick presets are centered and only shown for the active slider mode.
- **`nodalia-light-card.js`:** avoid replaying expanded controls during the power-down animation when the panel was already collapsed.
- **`nodalia-power-flow-card.js`:** unpause SVG flow animations after two animation frames without forcing a synchronous `offsetWidth` layout read.
- **Release metadata:** promote the **`1.1.1`** line from prerelease to stable **`1.1.1`**.

Per-alpha notes for **`1.1.1-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

---

## [1.1.0] - 2026-05-12

Stable **`1.1.0`**. Installs match **`package.json`**, **`hacs.json`**, **`nodalia-cards.manifest.js`**, **`nodalia-cards-1.1.0.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled **`CARD_VERSION`** on all published card modules.

### Highlights

- **`custom:nodalia-cover-card`:** Home Assistant **`cover`** card with open / stop / close, optional position and tilt sliders, compact layout, scroll-safe controls on mobile, and a visual editor aligned with the Fan Card. **`open_close_icons`** chooses vertical (↑↓) or horizontal (←→) arrows; **`auto`** follows the entity **`device_class`** so **`door`**, **`gate`**, and **`garage`** use horizontal arrows (better for sliding doors and similar), while blinds, shades, curtains, and shutters keep vertical arrows by default.
- **`nodalia-power-flow-card`:** diamond-style energy diagram, grid export / feed-in support, animated flows with viewport-aware motion pause, routing and chip polish, and locale-aware number formatting.
- **`nodalia-calendar-card`:** cached **`Intl.DateTimeFormat`** reuse on busy calendars to cut formatter churn.
- **Localization:** profile language resolution fixes, broader runtime and editor **`i18n`**, contributor docs (**`docs/TRANSLATIONS.md`**) and dashboard styling reference (**`docs/STYLING.md`**).
- **Broader card polish:** optional **`show_entity_picture`** on several device cards, alarm panel PIN and editor fixes, notifications **`tap_action`** for smart rules, deduplicated **`customCards`** registration, graph card cleanup of stray listeners, and removal of stray Spanish numeric fallbacks on power flow, circular gauge, and graph cards.

Per-alpha notes for **`1.1.0-alpha.*`** are archived in [`CHANGELOG-PRERELEASES.md`](./CHANGELOG-PRERELEASES.md).

---

## [1.0.5] - 2026-05-13

Stable **`1.0.5`**. Installs match **`package.json`**, **`nodalia-cards.manifest.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and **`CARD_VERSION`** on bundled card modules (**`1.0.5`**).

### Fixed

- **`nodalia-climate-card.js`:** temperature step controls now validate the current target through the climate number parser, keeping the explicit **`null`** guard against **`Number(null) === 0`** while still accepting numeric-string setpoints if an integration exposes them.

---

## [1.0.4] - 2026-05-13

Stable **`1.0.4`**. Installs match **`package.json`**, **`nodalia-cards.manifest.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and **`CARD_VERSION`** on bundled card modules (**`1.0.4`**).

### Fixed

- **`nodalia-climate-card.js`:** restored single-setpoint climate support when integrations expose valid **`min_temp`** and **`max_temp`** but no current target value, so normal thermostat dial dragging and **`+` / `−`** controls remain enabled.
- **`nodalia-climate-card.js`:** step controls now reject a missing target with an explicit **`null`** check instead of letting **`Number(null)`** become **`0`**.
- **`nodalia-climate-card.js`:** queued setpoint commits that wake an HVAC mode now include **`hvac_mode`** in the follow-up **`climate.set_temperature`** call when available, matching the Ecobee/template climate setpoint creation path while still trying **`set_temperature`** directly if no wake mode exists.
- **`nodalia-climate-card.js`:** queued temperature commits no longer treat an empty follow-up queue as numeric **`0`**, avoiding unnecessary retry loops after a successful setpoint update.

## [1.0.3] - 2026-05-13

First stable **`1.0.3`** release focused on refining the overall dashboard experience: major improvements to the **Climate Card**, expanded **hold actions**, visual polish across multiple cards, translation updates, editor improvements, and several rendering/runtime fixes discovered during the early alpha cycle.

This version stabilizes the entire **`1.0.3-alpha.*`** line into a polished production-ready release for HACS and manual installs.

Installs match:
- **`package.json`**
- **`nodalia-cards.manifest.js`**
- **`__NODALIA_BUNDLE__.pkgVersion`**
- bundled **`CARD_VERSION`**
all aligned to **`1.0.3`**.

---

### Added

- **Hold (long-press) actions** support for:
  - **`nodalia-humidifier-card.js`**
  - **`nodalia-vacuum-card.js`**
  - **`nodalia-insignia-card.js`**

- Separate hold handling for:
  - card body
  - icon
  - badge areas (where applicable)

- Optional:
  - **`hold_navigation_path`**
  - **`icon_hold_navigation_path`**
  for direct Lovelace navigation from hold gestures.

- Shared host-level gesture handling using:
  - **`NodaliaUtils.bindHostPointerHoldGesture`**
  improving reliability during shadow DOM re-renders.

- New visual editor controls and translations for:
  - hold actions
  - vacuum navigation options
  - chip radius presets

- New configurable:
  - **`styles.chip_border_radius`**
  available across most Nodalia cards.

- Visual editor presets:
  - Capsule
  - Soft
  - Rounded
  - Square

---

### Improved

- Significant **Climate Card** improvements:
  - better Ecobee compatibility
  - improved handling of `hvac_mode: off`
  - improved support for entities exposing null setpoints
  - cleaner dial rendering logic
  - better off-state visuals
  - more consistent mode icon behavior
  - improved interaction handling for edge-case thermostats

- Improved:
  - translations
  - editor consistency
  - rendering stability
  - dashboard responsiveness
  - animation behavior
  - icon visibility
  - contrast handling

- Better visual consistency across:
  - light
  - fan
  - humidifier
  - entity
  - climate
  - calendar
  cards.

- Improved inactive/off-state icon readability in both:
  - dark themes
  - light themes

- Improved dial track readability and thumb visibility on:
  - tinted backgrounds
  - heat/cool accent surfaces

- Improved automatic migration of legacy YAML defaults through:
  - `normalizeConfig`

---

### Fixed

- Fixed multiple Climate Card edge cases:
  - duplicated temperature display
  - invalid center thumb rendering
  - incorrect off-state visuals
  - incorrect `auto` HVAC icon
  - inconsistent off-state accent handling

- Fixed:
  - `ReferenceError` on `nodalia-entity-card.js`
  that could blank entire dashboard sections.

- Fixed:
  - collapsed controls animation regression on `nodalia-light-card.js`

- Fixed:
  - calendar icon contrast on accent-tinted surfaces

- Fixed:
  - legacy inactive icon colors causing washed-out visuals

- Fixed:
  - inactive dial tracks becoming unreadable on tinted climate surfaces

---

### Changed

- Climate Card:
  - `auto` HVAC mode now uses:
    - **`mdi:thermostat-auto`**
    instead of refresh-style icons.

- Off-state Climate Card visuals now use:
  - proper power glyphs
  - dedicated off accent styling

- Dial inactive track blending adjusted for improved readability.

- Bundle diagnostics and release metadata updated for stable `1.0.3`.

---

### Notes

This release also includes many smaller:
- rendering optimizations
- internal cleanup changes
- editor refinements
- translation updates
- animation tuning
- compatibility fixes

that were iterated throughout the alpha cycle but are not individually listed here.

---

## [1.0.2] - 2026-05-13  — Stability, Climate & UX Refinement

Stable **`1.0.2`**. Installs match **`package.json`**, **`nodalia-cards.manifest.js`**, **`__NODALIA_BUNDLE__.pkgVersion`**, and bundled module **`CARD_VERSION`** values (**`1.0.2`**).

This release focuses heavily on:
- climate card robustness,
- dual-range thermostat support,
- layout stability,
- i18n consistency,
- default theme compatibility,
- and overall UX polish across the bundle.

A large portion of this release was directly driven by community feedback after the `1.0.0` stable launch.

---

# ✨ Highlights

- Major Ecobee / `heat_cool` climate compatibility improvements
- New dual-range climate dial system
- Better default Home Assistant theme compatibility
- Improved English fallback handling
- More robust calendar recurrence deletion UX
- Better large-layout climate responsiveness
- Reduced layout instability and dead space
- Improved accessibility and localization consistency

---

# 🌡️ Climate Card Overhaul

The Climate Card received the largest set of improvements in this release.

## Added

### Dual-range `heat_cool` climate support

The card now properly supports thermostat integrations that expose:
- `target_temp_low`
- `target_temp_high`

instead of a single `temperature` setpoint.

This dramatically improves compatibility with integrations such as:
- Ecobee
- advanced HVAC systems
- comfort-band thermostats

### New dual-range circular dial

When using `heat_cool`:
- separate warm/cool arcs are rendered
- independent heat/cool thumbs are displayed
- current temperature stays centered
- the comfort band is visually represented

### Thumb focus system

Dual-range dials now support:
- thumb selection
- per-thumb `+ / −` adjustment
- whole-range shifting when no thumb is selected
- non-crossing constraints
- minimum comfort-band gap enforcement

### Configurable dial size

Added:
```yaml
styles:
  dial:
    max_size: 480px
```

with full visual editor support.

---

# 🛠️ Climate Fixes & Improvements

## Fixed

- Ecobee-style entities no longer display `0` / `0.0 °C` when `temperature` is `null`
- Climate cards now correctly respect Home Assistant temperature units (`°F` / `°C`)
- Null/non-finite climate values are handled safely
- Dual-range climates no longer rely on invalid `low <= high` assumptions
- `heat_cool` mode now always uses:
  - `target_temp_low`
  - `target_temp_high`
  instead of incorrectly sending `temperature`
- Better handling for integrations exposing many HVAC modes
- Improved dial scaling in larger layouts
- Fixed large empty vertical areas below climate controls
- Improved multi-row mode button layouts
- Better compact handling for 4–6+ HVAC modes
- Improved superscript/unit positioning inside the dial
- Improved auto-height dashboard behavior
- Improved layout stability inside section views

## Accessibility & UX

- Better `aria-label` localization
- English fallback labels for climate states/actions
- Improved focus behavior for range controls
- More consistent translation fallback behavior

---

# 🗓️ Calendar Improvements

## Fixed recurring event deletion UX

Recurring event deletion flows were significantly improved.

### Improvements

- Recurrence dialogs now reliably appear from compact calendar mode
- Overlay/dialog synchronization fixed
- Canceling recurrence deletion cleanly restores the previous view
- Better inline error feedback when deletion fails
- Added translated recurrence deletion error messages

---

# 🌍 i18n & Translation Improvements

This release includes a major fallback consistency pass.

## Fixed

- English fallback behavior across nested translation maps
- Mixed-language labels in edge cases
- Runtime fallback inconsistencies
- Hardcoded Spanish climate labels
- Better cached locale merging performance

## Improved

- Translation consistency between cards
- Shared locale merging behavior
- Runtime translation performance

---

# 🎨 Layout & Theme Compatibility

## Improved

- Default Home Assistant theme compatibility
- Better transparency/surface fallbacks
- Improved contrast handling
- Better large-grid responsiveness
- Cleaner auto-height section behavior
- Reduced dead space in climate layouts
- More stable dashboard rendering in dense mobile layouts

---

# ⚡ Performance

## Improved

- Cached locale merge usage
- Reduced unnecessary runtime merges
- Cleaner climate render signatures
- Better handling of unknown temperature values
- Less layout churn in responsive climate layouts

---

# 🧩 Repository / Build

## Changed

- `.pnpm-store/` is now ignored in `.gitignore`
- Internal bundled versions are fully synchronized across:
  - `package.json`
  - `manifest`
  - `__NODALIA_BUNDLE__`
  - bundled `CARD_VERSION`s

---

# 🙌 Community-driven Release

A huge part of `1.0.2` came directly from:
- user bug reports,
- climate compatibility testing,
- translation feedback,
- layout edge cases,
- and real dashboard usage shared by the community after `1.0.0`.

Thanks to everyone testing, reporting issues, suggesting improvements, and helping shape Nodalia Cards so quickly after launch.

---

# 🏁 Summary

`1.0.2` turns the initial stable launch into a significantly more robust and production-ready experience.

This release especially strengthens:
- climate interoperability,
- thermostat UX,
- layout reliability,
- i18n consistency,
- and dashboard scalability.

Smarter climate interactions.  
Cleaner layouts.  
Better compatibility.  
More polished UX.  
Built for real Home Assistant dashboard
---
## [1.0.1] - 2026-05-12

### Changed

- **`CARD_VERSION`** on all bundled card modules is **`1.0.1`**, matching **`package.json`** and **`__NODALIA_BUNDLE__.pkgVersion`**.
- Person card and alarm panel use English fallbacks when **`NodaliaI18n`** is missing (`emptyBody`, default alarm title / editor placeholder).
- English **`person.emptyBody`** in **`nodalia-i18n.js`** uses the same “Configure `entity`…” wording as the card fallback.

### Fixed

- **`translateMediaPlayerState`** always returns a string for unknown media states (`en.unknown` with final **`"Unknown"`** fallback).

---

## [1.0.0] - 2026-05-12

First stable `1.0.0` release of **Nodalia Cards**.

This release promotes the full `1.0.0-alpha.*` / `1.0.0-beta.*` development cycle to the stable `main` line. It consolidates the new Calendar and Notifications cards, major Advance Vacuum improvements, broader multilingual support, visual-editor hardening, safer service actions, and a more reliable HACS/bundle loading experience.

Installs should match:

- `package.json`: `1.0.0`
- `window.__NODALIA_BUNDLE__.pkgVersion`: `1.0.0`
- Recommended Git tag: `v1.0.0`

### Highlights

| Area | Summary |
|------|---------|
| Calendar | Native Home Assistant events, large popup, recurring events, forecast integration and native delete support. |
| Notifications | New smart notification center with grouped alerts, persistent dismissals, mobile delivery and visual editor. |
| Advance Vacuum | More stable map rendering, shared session persistence, cleaner controls and better room/zone/goto/routine handling. |
| Visual editors | Better native HA selectors, color pickers, collapsible sections and multilingual labels. |
| i18n | Runtime and editor translations expanded across supported languages. |
| Bundle / HACS | More reliable single-file loading, version diagnostics and cache validation. |
| Security | Safer URL handling, strict service-action options and service allowlists. |
| Performance | Reduced unnecessary renders, lighter signatures and smoother animations. |

---

### Added

- New `custom:nodalia-calendar-card`.
- New `custom:nodalia-notifications-card`.
- Calendar event composer for native Home Assistant calendar events.
- Calendar support for:
  - title,
  - description,
  - location,
  - all-day events,
  - timed events,
  - recurring events,
  - custom recurrence intervals,
  - event color metadata.
- Calendar large popup with:
  - monthly view,
  - day detail view,
  - event detail view,
  - forecast chips,
  - native event creation,
  - native event deletion when supported by Home Assistant.
- Notifications card with:
  - smart alerts,
  - compact/expanded stack,
  - persistent dismissals,
  - custom notifications,
  - per-entity overrides,
  - optional shared persistence,
  - optional mobile notification delivery.
- Smart notification sources for:
  - calendar events,
  - vacuum state and errors,
  - heat/cold recommendations,
  - humidity and dehumidifier recommendations,
  - rain forecast,
  - low battery,
  - humidifier tank state,
  - printer ink level,
  - media players active in empty rooms.
- Mobile notification support for:
  - modern `notify.*` entities via `notify.send_message`,
  - legacy `notify.mobile_app_*` services,
  - optional critical alerts for supported mobile targets.
- Shared cleaning-session persistence support for Advance Vacuum through `shared_cleaning_session_entity` or webhook.
- Visual editor support for more native Home Assistant controls:
  - entity picker,
  - icon picker,
  - color picker,
  - domain-filtered selectors.
- Editor i18n catalogs for additional cards and shared controls.
- Full editor locale files for:
  - `de`,
  - `fr`,
  - `it`,
  - `nl`,
  - `pt`,
  - `ru`,
  - `el`,
  - `ro`.
- Runtime/editor language support and normalization improvements across:
  - Calendar,
  - Notifications,
  - Advance Vacuum,
  - Vacuum,
  - Climate,
  - Alarm Panel,
  - Entity,
  - Person,
  - Weather,
  - Light,
  - Fan,
  - Humidifier,
  - Power Flow,
  - Media Player,
  - Navigation,
  - Insignia.
- Icon animation toggles for active states in:
  - Weather,
  - Fan,
  - Humidifier,
  - Vacuum,
  - Advance Vacuum.
- Bundle diagnostics via `window.__NODALIA_BUNDLE__` with package version and hash.

---

### Changed

- `nodalia-cards.js` is again the recommended single-file entrypoint for HACS/manual installs.
- Calendar card now uses native Home Assistant calendar persistence instead of local/reminder-only storage.
- Calendar recurring events now use Home Assistant-compatible `dtstart` / `dtend` payloads.
- Calendar forecast loading is more resilient and uses modern Home Assistant forecast APIs where available.
- Notifications card visuals now align more closely with the Nodalia Entity Card design language.
- Notifications compact stack now uses decorative rear layers with controlled height, opacity and spacing.
- Advance Vacuum footer controls now use fixed grid slots for left/center/right buttons.
- Advance Vacuum side controls no longer grow to match the primary button when utility panels are open.
- Advance Vacuum surfaces now share `--av-*` design tokens across:
  - controls,
  - mode pills,
  - map frame,
  - map tools,
  - zone handles,
  - room markers,
  - goto markers,
  - room chips,
  - utility options,
  - routine tiles.
- Advance Vacuum map raster URL cache busting now depends on the map entity update time, not live robot position.
- Advance Vacuum map transitions reuse the same image element when the logical map URL is unchanged.
- Advance Vacuum zone mode no longer shows the extra zone-count chip in the modes panel.
- Fan and Humidifier active-icon animations use compositor-friendly `translate3d`.
- Weather icon animations avoid expensive filter animation paths where possible.
- Navigation/media player presentation was refined for smoother long-session use.
- Render signatures were made more selective to reduce unnecessary work.
- Locale string merging is cached to reduce allocation churn.
- Climate drag listeners are attached only during active drag operations.
- Security controls are exposed more consistently in visual editors.
- Custom service actions can be restricted with strict mode and allowlists.
- URL actions are sanitized before navigation/opening.
- New-tab URL actions use safer `noopener,noreferrer`.

---

### Fixed

- Calendar recurring event creation no longer fails with Home Assistant errors about `start` / `end` versus `dtstart` / `dtend`.
- Calendar custom recurrence now validates frequency and interval before sending.
- Calendar event detail no longer shows raw `RRULE` for common recurrence types.
- Calendar composer no longer clips in empty or small popup states.
- Calendar forecast data no longer disappears in several provider/timezone combinations.
- Calendar loading no longer causes repeated refresh loops in installations with many state changes.
- Calendar stale event state is cleared after load errors to avoid ghost entries.
- Notifications entrance animation no longer gets removed before first paint by immediate Home Assistant re-renders.
- Notifications entrance animation no longer replays simply from scrolling inside the same panel.
- Notifications stack no longer collides with cards below it in compact mode.
- Notifications no longer auto-add source chips when a custom message intentionally omits `{source}`.
- Notifications avoid sending mobile alerts that were dismissed while queued.
- Notifications mobile sent markers are persisted only when at least one channel succeeds.
- Vacuum errors such as `main_brush_jammed`, `lidar_blocked`, `filter_blocked`, `return_to_dock_fail` and similar states are shown as real translated errors instead of generic paused/unknown states.
- Advance Vacuum shared persistence no longer clears helpers accidentally when payloads exceed helper limits.
- Advance Vacuum shared session restore correctly preserves routines and utility panel state.
- Advance Vacuum webhook-only persistence deduplicates empty sessions.
- Advance Vacuum strict service mode no longer opens everything when allowlists are empty.
- Advance Vacuum helper persistence is not blocked by user-facing service allowlists.
- HACS cache/version confusion is easier to diagnose through bundle metadata.
- Visual editors no longer leak large amounts of Spanish/English mixed text in non-Spanish locales.
- German/Dutch/Italian/French editor labels no longer show broken generated fragments such as partial `Show`, `Enable` or `Open` translations.
- Insignia horizontal scroll strips no longer clip pill shadows at the bottom.
- Insignia icon-only pills keep safer default vertical spacing.
- Weather forecast date labels now respect the resolved HA/card locale instead of sticking to the browser/default language.
- Home Assistant modern `notify.send_message` payloads avoid unsupported legacy fields where needed.
- Several long-session animation paths were optimized to reduce stutter.

---

### Removed

- Calendar local quick reminders and completed-event persistence helpers were removed from the final stable design.
- Calendar no longer relies on localStorage/input_text completion state for native event workflows.
- Calendar editor options related to completed-event persistence were removed.
- Old experimental loader behavior that depended on auxiliary files being served beside the main HACS filename was replaced by the stable single-file bundle path.
- Several obsolete or duplicate editor i18n override blocks were consolidated.

---

### Card version alignment

For this milestone, the following card metadata is aligned with the stable `1.0.0` release line:

- `nodalia-notifications-card`
- `nodalia-calendar-card`
- `nodalia-advance-vacuum-card`

Other internal `CARD_VERSION` values may remain card-specific where they track independent component evolution.

---

### Upgrade notes

1. Redownload the repository from HACS or install the GitHub release/tag `v1.0.0`.

2. Make sure the Lovelace resource points to the bundled file:

   `/hacsfiles/nodalia-cards/nodalia-cards.js`

3. Hard-refresh the browser or clear frontend cache if Home Assistant still loads an older bundle.

4. Verify the loaded version in the browser console:

   `window.__NODALIA_BUNDLE__`

   Expected result:

   `pkgVersion: "1.0.0"`

5. If you used prerelease Calendar completion helpers, review your Calendar card YAML because the stable card now relies on native Home Assistant calendar events instead of completed/reminder helper persistence.

6. If you use strict service actions, review each card’s allowed services/domains after upgrading.

---

## [0.6.1] - 2026-05-05

Patch stable release on `main`.

### Fixed

- Editor i18n consistency for newly added service-security labels.
- Navigation media-player background sanitization.
- Navigation customization support for:
  - `styles.media_player.border`,
  - `styles.media_player.border_radius`,
  - `styles.media_player.box_shadow`.

---

## [0.6.0] - 2026-05-05

Second stable release on `main`.

This release focused on refinement, stability, security hardening, smoother interactions and internal architecture improvements across the bundle.

### Highlights

- Smoother Graph card hover and tooltip handling.
- Reduced Navigation bar and mini-player animation flicker.
- Better media-player visual alignment with the Nodalia design system.
- Strict service-action controls exposed in visual editors.
- Safer URL handling.
- Runtime style sanitization in critical paths.
- Shared render-signature helper.
- CI pipeline with install, test and bundle checks.
- Stability checklist for the `0.6.0` release line.

---

## [0.5.0] - 2026-05-06

First stable release on the `0.5.x` line.

This release consolidated interaction smoothing, security hardening, editor UX improvements and broader translation coverage.

### Highlights

- Shared `sanitizeActionUrl()` helper.
- Safer new-tab actions.
- Optional strict mode and allowlists for service actions.
- CSS/style sanitization in configurable render paths.
- Improved Graph hover fluidity.
- Reduced drag overhead in sliders and Climate dial.
- Improved Insignia icon-only sizing and scroll behavior.
- Expanded editor and runtime i18n coverage.

---

## [0.4.0] - 2026-05-06

Stable `0.4.x` release.

This release focused on sharper history visuals, a more dependable Navigation shell, shared tint/contrast logic, a full Insignia editor and broader editor/i18n polish.

### Highlights

- Reworked Graph card line and area visuals.
- Improved automatic graph ranges by metric.
- Navigation bar shelf geometry and full-width options.
- Better media artwork handling.
- Shared `NodaliaBubbleContrast` logic.
- Stronger Entity/Fan/Humidifier visual consistency.
- Full Insignia visual editor and tinting system.
- Wider Spanish editor normalization and locale coverage.

---

## [0.3.0] - 2026-05-04

Stable `0.3.x` release.

This release brought major multilingual UI improvements, Power Flow refinements and broader editor support.

### Highlights

- Runtime dictionaries for additional locales.
- Expanded Lovelace editor translations.
- Major Power Flow layout and SVG improvements.
- Improved Climate, Person and Advance Vacuum visuals.
- Better Music Assistant localized browse labels.

---

## [0.2.1] - 2026-05-03

### Fixed

- Rebuilt `nodalia-cards.js` with `window.__NODALIA_BUNDLE__` metadata to help confirm the actually loaded version and break stale caches.

---

## [0.2.0] - 2026-05-03

First stable multilingual release.

### Highlights

- Runtime i18n module.
- Visual editor i18n maps.
- Initial support for `es`, `en`, `de`, `fr`, `it` and `nl`.
- Bundle support via `nodalia-cards.js`.
- Initial broad editor translation coverage.

---

## [0.1.0]

Initial public development line.
