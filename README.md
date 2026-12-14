# V2.6.5 — Unified WordArt Mode

- WordArt is now a third mode alongside Single and Compose, with the same header, theme tokens, Reset and Export location. The app does not open a tab, navigate, use an iframe, or put the comment in the URL. Mobile uses the familiar Preview/Edit controls plus text/image tools.
- The selected question is copied on the first entry only. Subsequent switches retain both workspaces in memory, including the cover text, settings and local image library; use “ใช้คำถามที่เลือกจาก Comment” to intentionally replace the cover headline. The original comment is never edited by WordArt.
- The complete standalone `wordart.html` remains available for legacy bookmarks. `scripts/build-wordart-mode.py` generates the native scoped DOM module and local fallback font stylesheet from it. `scripts/wordart-mode-ui.css` defines the theme/layout adapter. Regenerate after updating the standalone renderer.
- Service worker v2650 caches the integrated assets. Run `node tests/wordart-v265.cjs` and `node tests/wordart-v264.cjs`. Native iOS/Safari and physical browser interaction still need manual QA.

# V2.6.4 — WordArt Cover Studio

- Add SCWORK WordArt Studio as an isolated same-origin page (desktop WordArt and mobile WordArt Studio · ปกคลิป). Opens in a new tab to preserve the current unsaved composition; the selected or first comment text is copied as an editable headline, without username, avatar or project data. A URL fragment is cleared after import. Original Comment, Caption, Visual, Shuffle, and motion/export modules remain unchanged.
- Includes Thai word wrapping, hashtag badge and bracket highlights, silhouette-based face-aware placement, Remix, 15 WordArt presets, 13 optional online fonts with 3 embedded offline Thai fallback families, 5 material choices, backing strips, local subject library, Anti-Fringe, Edge Rim Light, reference palette, VS/Blur/Zoom, five aspect ratios and isolated QA/PNG render paths. Subject library is session-local. Face zone is a heuristic for transparent/cutout images, not ML face detection. No photo/media upload.
- Service worker v2640 caches the self-contained WordArt page and launcher. Source and Canvas tests: see tests/wordart-v264.cjs and TEST_REPORT.md. Physical iOS/Safari and real browser interaction remain pending.

# V2.6.3 — Visual Question Identity Shuffle

- Visual Overlay now offers Original SCWORK, Shuffle Name (initial avatar), and Shuffle Name + Avatar (existing mock identity library, initial fallback if photo cannot load). Random selection is explicitly labeled as a fictional name in the card. Press Shuffle to change identity; name and avatar are stable across pages, topics, static and motion exports until changed. Opening a new Visual Studio session starts in original mode. No mutation of source question or composition; Sync Question and fixed header bounds unchanged. Added name row may reduce fitted card size for long names/questions. Browser rendering and device tests pending. Cache v2630.

# V2.6.2 — Expanded Technical Visual Library

- 10 added topics in Basic and Pro (19 per level, 38 total; 152 four-page visuals). New topics: Vector/Raster, Links/Embed, Fonts/Outline, PDF/X, Offset/Digital, GSM/Thickness, UV/Lamination, Foil/Emboss, Barcode, White Ink. Basic vs Pro share original schematic geometry where appropriate, but Pro provides deeper production notes and terminology. Topic dropdown grouped by category. Motion page 01, product photo import page 04, existing Sync and export pipelines unchanged. Source references in each pack. Barcode illustrations are nonfunctional schematic only. Browser/device visual QA pending.

# V2.6.1 — Basic / Pro Knowledge Expansion

- Basic remains the existing nine topics and 36 pages. Pro adds nine technical topic sets and 36 original schematics; page 01 has a separate animated diagram driven by the same scene engine as the Pro static illustration. All existing exporters, including ProRes, reuse SCMotion.draw. Pro topic IDs isolate manual titles, imported examples and filenames. Explicit technical questions can auto-select Pro; ambiguous questions require manual selection. Pro page caption is a local copyable draft with required tags, not a change to existing contextual Caption Engine. All diagrams are schematic, no measured color claims or universal production tolerances. Browser/export visual QA and detailed technical editorial review remain pending.

# V2.6.0 — ProRes 4444 Alpha (Beta)

- Optional MOV export for overlay motion page 01. Always 1080×1920, selected 15/24/30 FPS, 3 or 5 seconds initially (up to 150 frames). Original logo and shared question card native header; transparent center; unchanged animated bottom. Pinned single-thread @ffmpeg/core 0.12.10 loaded from jsDelivr on demand in a dedicated worker. No media upload or API; first use needs internet and sufficient RAM. Existing MP4/GIF/static exports retained. ProRes export uses PNG RGBA frames, prores_ks profile 4, yuva444p10le, alpha_bits 16, verifies actual alpha using a 16×16 probe before generating frames, then checks MOV track ap4h/1080×1920. No fake fallback. Cancellation terminates worker, bounded PNG input 96 MB and MOV output 180 MB, recommends Mac/Desktop. Browser runtime and mobile/editor QA still pending; do not advertise as guaranteed iPhone support. Cache v2600.

# V2.5.9 — Full HD MP4 Header Quality

- Full MP4 White/Green now builds a native-size header from original logo and shared comment-card PNG, without nested SVG image rasterization. High-quality resampling, cached native header, same locked layout. Capture contentHint=detail where supported. Requested bitrate 24/12/6 Mbps for 1080/720/540 widths. Full HD 1080×1920 default remains. Actual encoder bitrate is browser-controlled; H.264 chroma subsampling and lossy compression remain.
- Verify capture track dimensions when available and MP4 sample-entry or track metadata before download; reject mismatch or unreadable metadata. Existing GIF, PNG, bottom-only video and other modules unchanged. Source and synthetic MP4 metadata tests passed; actual export sharpness, device encoding and editor QA pending. Cache v2590.

# V2.5.8 — Full Animated MP4

- Full composition MP4 white and green-screen modes reuse the locked SVG header and the same lower-panel motion renderer. Default 1080×1920 and 30 FPS; 540/720 widths and 15/24 FPS remain selectable. Native H.264 MediaRecorder capability detection; unsupported browsers disable MP4, never rename WebM. Real-time frame cadence depends on device; keep the tab visible. MP4 has no transparency; green screen requires a compatible editor and may remove matching green diagram content unless keyed only in the window. GIF transparent and existing split/static exports retained. MP4 download and optional native file sharing. Cache v2580.
- Source regression test included; actual device recording and TikTok/CapCut import require browser QA.

# V2.5.7 — Unified Animated Overlay GIF

- Full Animated GIF exports the existing locked header, original selected logo, Sync Question card, transparent center, and page 01 animated lower panel in one 9:16 GIF. First frame is full-size; subsequent frames update only the opaque bottom region with GIF disposal 1. 540×960 / 720×1280 default / 1080×1920, FPS capped at 15/12/8 respectively, 24 MB cap. 1-bit alpha and 255 opaque palette colors (index 0 reserved). Existing static and split exports unchanged. No API.
- GIF colors and translucent edges are approximated; check editor compatibility. Source checks and encoded test fixture generated; actual browser export, real logo appearance and iPhone/editor QA pending. Cache v2570.

# V2.5.6 — Motion Visual Engine (pilot)

- Optional Motion Mode in Video Overlay page 01 for all 9 technical topics. Only lower panel animates; existing logo, question sync, transparent video area, header, all four static pages and their exports remain unchanged. Play/Pause/Restart, 3/5/8/10 sec, loop toggle; respects reduced motion. Motion off initially. Pages 02–04 remain static intentionally.
- Export bottom-only GIF89a at 540 px width, up to 15 FPS, fixed 256-color palette, max 24 MB, incremental LZW and cancel. Video export 720 px width at selected FPS via MediaRecorder MP4 if supported, otherwise honestly labeled WebM, or disabled. Header-only full-size transparent PNG for compositing separately. No API or external dependency. GIF color not suitable for color proof; recording duration/FPS may vary by device.
- Structural checks, mocked draw and independent LZW decoding passed. Real browser canvas, actual GIF playback, MediaRecorder and iPhone QA pending. Cache v2560.

# V2.5.5 — Sync Question by Default

- Visual Overlay opens with Sync Question checked. The selected comment is reused as the card label when it matches the active Visual Topic and fits the 80-character limit; otherwise the curated topic question is used. Main card text is a short topic name, avoiding duplicated questions. Switching topics cannot retain an unrelated question. All four pages retain the same header.
- Uncheck Sync Question to restore the label “ทริคเล็กๆ” and an editable manual title; per-topic manual edits are retained until the dialog is reopened. Each new open defaults to sync on. No edits to the source comment or caption modules.
- Source-level resolver, shared renderer mock, geometry and syntax checks passed. Real browser/iPhone rendering and export pending. Cache v2550.

# V2.5.4 — Tip Card & Product Application

- Overlay headline now uses the same Canvas Comment renderer (font family, weight, bubble, avatar and wrapping), with a single SCWORK tip label “ทริคเล็กๆ” and no simulated customer attribution. The adapter uses a copy of selected comment settings/defaults, never mutates composition state. Optional title stroke is retained. Locked header/transparent center/logo slot unchanged; tip card fits the reserved header region.
- Fourth Product Application diagram for all 9 packs; optional user-supplied product photo on page 4, kept per topic for the current session only. Product diagrams are schematic, not real production evidence. Both overlay and full modes export four independent PNGs in ZIP. Total 36 visual pages / 108 full-mode ratio variants. SVG tip card includes raster PNG from the shared renderer.
- Structural checks and syntax passed. Actual browser Canvas, Thai font, PNG/ZIP alpha and physical iPhone QA pending. Cache v2540.

# V2.5.3 — Transparent Overlay Header & Optional Stroke

- Remove all generated header backing shapes (navy background, white logo plate, top orange divider). Keep original logo pixels and locked 540×218 fit slot / 422 px header geometry. Title uses regular weight 400 and the existing deep blue by default, with optional white stroke (off initially, 1–12 px). Bottom visual and other modules unchanged.
- The imported logo itself is not modified; use a transparent PNG to avoid baked-in backgrounds. Source-level SVG and geometry checks passed; actual browser rendering and PNG alpha/iPhone checks remain pending. Cache v2530.

# V2.5.2 — Video Overlay Studio

- Default Visual Studio layout: transparent 1080×1920 video overlay. Locked 422 px header (22%), fixed logo slot with preserveAspectRatio meet, editable dark-blue bold white-outline headline. Bottom height 25–45% (35% default); video cutout is actual SVG transparency and exported PNG alpha, not the preview checkerboard. Same header shared across 3 frames. Original full visual mode still supports all 3 ratios.
- Q&A and Go!! logo assets from repository; Master Logo import accepts original PNG/JPEG/WebP, local storage best effort. Master original is not bundled. No invented logo. Actual video is composed in editing software, not imported in this version.
- Source-level geometry, legacy templates and syntax tested; real PNG alpha, Thai font, and iPhone visual QA pending. Cache v2520.

# V2.5.1 — Expanded Technical Visuals & Local Reference Library

- Six new visual packs: Rich Black, Pantone C/U, AM Halftone / LPI, Overprint / Knockout, Misregistration and Fold Cracking. Total 9 topics × 3 diagrams × 3 aspect ratios = 81 SVG variants. The first four existing knowledge-backed additions retain source IDs; Halftone and Fold Cracking use separate technical references VIS-REF-01 (Adobe InDesign halftone frequency) and VIS-REF-02 (Holmen/Iggesund creasing and folding). No modification to caption knowledge runtime. All colors and print defect diagrams are schematic.
- New local IndexedDB Reference Library for user-provided Software Screenshots and Production Photography. Requires image title and source/rights; imports JPEG/PNG/WebP up to 12 MB, previews, downloads originals and deletes with confirmation. Starts empty, no third-party assets bundled. Data is local to browser and may be lost if storage is cleared; export originals for backup. No automatic screenshot or photo generation.
- Existing app.js and caption modules unchanged; cache v2510. SVG structural, topic matching and integration checks passed; actual browser rendering, IndexedDB import/export, iPhone and PNG/ZIP QA pending.

# V2.5.0 — Visual Studio (pilot)

- New independent Visual Studio dialog: three curated visual packs based on existing Knowledge Library KL-05-006, KL-02-001 and KL-05-001. Each pack has three separate technical SVG diagrams and selectable portrait 1080×1920, wide 1920×1080 or square 1080×1080 output. Optional SCWORK text signature, not a master-logo reproduction. No external image or AI API.
- Auto-select only on a single clear topic match from the active comment; ambiguous/unknown topics require manual pack selection. PNG/SVG single and ZIP of 3 independent PNGs; native share if supported. Color illustration is not an ICC proof. No fabricated software screenshot. SVG text depends on local fonts; inspect PNG before use.
- Desktop Visual entry in header, phone entry inside Edit tools to preserve the approved header and bottom navigation. Core app.js, caption and knowledge sources unchanged. PWA cache v2500. SVG structure/size and matching checks passed; browser rendering, PNG/ZIP/share and actual iPhone validation pending.

# V2.4.2 — Safe Reset & Compact Phone Controls

- Reset button next to appearance toggle. Reset View returns Fit zoom and scroll positions without replacing artwork, preferences, templates or training data. Reset Project uses existing confirmation and Undo-supported default template path; no browser reload or storage clearing.
- Phone-only Layers and Project & Brand Presets controls share one row; their existing details open full width, one at a time. Desktop and tablet native sections remain independent. V2.4.1 viewport and navigation unchanged.
- Code review priorities: IndexedDB project recovery; persistent platform draft recovery and feedback backups; actual WebKit/device regression checks; expand Facebook approved style rules and official X length validation. These are roadmap items, not implemented in this release.
- Syntax and isolated controller/static checks passed; physical device visual validation pending. PWA v2420.

# V2.4.1 — Mobile Fit-to-Page

- Phone-only fixed visual-viewport App Shell with bounded Header / active workspace / bottom navigation. Edit tools scroll inside their pane, not the entire page. Preview stage uses the remaining available height; original Fit/Zoom controls are retained. Compact chrome on short viewports and focused-field reveal. Explicit Preview/Edit selection remains independent of keyboard detection.
- Preview button Deep Blue (#17355D), Edit Pantone 1505 C digital approximation (#FF6900) with dark text; both retain distinct colors in inactive state, active state adds outline and checkmark. Tablet/desktop and caption engine unchanged. Cache v2410.
- Syntax and isolated viewport/navigation checks passed; actual iPhone Safari visual validation pending.

# V2.4.0 — Mobile Native Workspace

- Phones start in Edit; two explicit bottom tabs switch Preview / Edit, with a quick Preview button at the top of Edit and another directly below the question field. The same canvas, artwork state, selected object, history, zoom and export pipeline are retained. No keyboard event selects a tab or resets the artwork.
- Phone edit uses normal page scrolling, not fixed body height or nested tool-pane scroll. Preview has its own large viewport-sized stage and is refitted when requested. Visual viewport only supplies modal sizing and preview refresh; stale keyboard metrics do not suppress Preview. Tablet/desktop retain their existing layout and tablet split settings.
- TikTok/Instagram/X and Facebook Writing DNA sources unchanged. PWA cache v2400. Syntax and simulated view-switching checks passed; actual Safari/iPhone visual testing and production deployment pending.

# V2.3.2 — iOS Keyboard Editing Mode

- Replaces locked-preview keyboard handling with phone-only temporary editing mode. During software keyboard display, preview and splitter are temporarily hidden, tools get the remaining visible height, and a Done control is provided. Caption and other dialogs are positioned within the visual viewport; active field is scrolled into view. Visual viewport scroll offsets are tracked as well as height. Normal saved split, canvas data and zoom are restored when keyboard closes.
- Skip canvas rendering while editing mode is active; no changes to Narrative, social writing rules, export or desktop/tablet layout. Existing question selection remains single synchronous selection (no second animation-frame selection).
- Syntax and simulated viewport/focus tests passed; real iPhone/Safari visual verification pending. Cache v2320.

# V2.3.1 — Adaptive Facebook Writing & Phone Editing Stability

- Facebook-only approved Writing DNA profile: hook, structure, paragraph spacing, CTA. Suggests hook and spacing from approved local examples, then requires explicit approval; reorders reviewed single-topic narrative passages without reusing example prose or adding facts. Existing Facebook output remains default until enabled. Multi-topic/unreviewed results keep existing safeguards.
- Phone question field uses a placeholder rather than editable starter text; existing text is selected on initial focus for easier replacement. Coalesce live layer/transform updates; retain undo and output resolution. Freeze preview height during keyboard resize when room permits, restore saved split, classify phone by physical screen size rather than viewport height. No desktop layout change.
- TikTok engine/controller unchanged. 15 baseline checks, isolated adaptive/guard/isolation cases and JS syntax checks passed. Real Safari/iPhone tests pending. PWA cache v2310.

# V2.3.0 — Multi-Platform Content Studio

- TikTok controller and Narrative runtime remain byte-for-byte unchanged. New isolated Facebook, Instagram and X panels share reviewed Knowledge Library, not TikTok presets or feedback.
- Brand-colored selector and social action buttons; default TikTok on open. Separate in-session drafts, local presets and local feedback per platform. Exact-question approved style may affect tone/length only, not facts.
- Facebook educational narrative; Instagram visual-first; X one topic with complete passages that fit conservative weighted 280-character estimate. Copy blocked for over-limit X. All posts carry #scwork #กราฟฟิค; FB/IG cap 5, X cap 3 as studio policy.
- 15 TikTok baseline lengths, 45 social engine tests and 14 additional checks passed. Physical Safari/browser integration remains pending; X count is deliberately conservative, not official twitter-text.
- PWA cache v2300.

# V2.2.6 — Phone Default Workspace

- Phone workspace defaults to a 30% preview / approximately 70% tools split (excluding splitter thickness), matching the supplied iPhone reference. The existing draggable separator and Fit behaviour remain intact.
- A new phone-only preference key applies the new default once for existing phone users; later adjustments are remembered. Double-click restores the device default. Tablet and desktop layout and tablet preferences are unchanged.
- Factory template, export dimensions, Narrative engine and hashtag rules are unchanged. PWA cache v2260.
- Syntax and isolated workspace preference tests passed; real Safari/browser visual verification pending.

# V2.2.5 — Narrative Regression Protection

- Restore Narrative Long as initial default and migrate legacy local preset once, preserving CTA, tags, tone and template. Explicit saved v5 selections remain available.
- Expand colloquial DPI aliases and matching scope in source and bundled runtime. Retain 15 reviewed packs and conservative scope guard (HEX and generic Pantone remain unreviewed).
- Show active Narrative version/depth and version caption assets/PWA cache. V2.2.4 hashtag and iPhone editor changes retained.
- Runtime validation: 18 grounded questions (15 packs + 3 conversational cases), 4 scope guards, 2 preset migration cases; JS syntax checked. Physical Safari and production browser not tested.

# V2.2.4 — TikTok Hashtag Guard & iPhone Stability

- All publish-ready caption output is limited to five unique hashtags, always beginning with #scwork #กราฟฟิค. Topic-specific tags retain priority; existing presets and manual edits are normalized at preview/copy. Inline tags are consolidated in the publish preview. Copy caption and Copy all include mandatory tags.
- Mobile preview uses at most 1600 px on the longest edge (export resolution unchanged), avoids unnecessary canvas reallocation, bounds inactive decoded image cache, and releases temporary export canvases. Image loading and encoding have timeout errors rather than indefinite waits. Mobile viewport updates are coalesced and no longer force scroll resets; iPhone caption controls fit narrow safe-area layouts.
- PWA cache v2240. Physical iPhone/Safari regression testing remains required before release.

# V2.1.24 — Below Logo Touch Fix

- Native button click and non-interactive SVG for Position buttons.
- Below Logo requires an unlocked comment in Compose and a visible canvas logo; maintains scale, rotation and gap. If there is insufficient room, it reports the issue instead of overlapping.
- Service worker cache updated to v2124.

# V2.1.21 — Transform / Layout controls

- Transform is always expanded when an object is selected. Layout is a collapsible section, closed by default. All four position buttons and existing rendering logic are unchanged.
- Service worker cache updated to v2121.

# V2.1.20 — Three Position Controls

Transform now displays only Top Center, Center, Bottom Center in one row. Existing position logic (top 2%, bottom 18%, subject to object size), logo placement, and all other functionality are unchanged.

# V2.1.18 — Distinct Position Presets

Horizontal inset 1%, top inset 2%, bottom inset 18% of canvas height when space permits. Adaptive caps preserve separation for large fitting objects; oversized objects are centered on that axis. Object dimensions and rotation are preserved. Existing saved projects are not repositioned automatically. All other features inherited.

# V2.1.17 — Compact position controls

Transform Position: nine original anchors in two rows (5 + 4), same order and position logic. All other features inherited from V2.1.16.

# V2.1.16 — Transform before Layout

Transform is now immediately after Create, before Layout and Layers. All other functions and assets remain unchanged from V2.1.15.

# V2.1.15 — Transform before Layers

Transform is now directly after Layout, before Layers, on all device sizes. All controls and rendering logic are unchanged.

# V2.1.14 — Transform panel order

Transform is now directly after Layers in the left/tools panel on desktop, tablet and mobile. It remains collapsed by default and appears for a selected object. All placement logic and other settings are unchanged.

# V2.1.13 — Bottom Safe Position

Bottom-left, bottom-center and bottom-right now reserve 18% of canvas height (previously 5%), matching the existing bottom Safe Zone guide. For 1080 × 1920, a fitting object moves up 249.6 px. Large objects use the available-space cap. All other anchors and horizontal placement remain unchanged. No existing saved positions are migrated.

# V2.1.12 — Position Presets

- Transform: replace X/Y/Width/Height fields with nine one-tap position icons in Compose. Outer positions use a 5% inset (or less for large objects). Moves only the selected unlocked object, preserving its size and angle. Resize and free movement remain available via the bounding box. Attached logos continue to use their own placement controls. In Single mode, the card-only export has no composition position.
- PWA cache version updated.

# V2.1.11 — Thai Reply Heading

Reply comments use ตอบกลับความคิดเห็นของ followed by the username on a separate bold line. Simulated questions retain ตอบกลับความเห็นของ; replacement names/images retain a visible disclosure. Shared canvas rendering applies to composition and individual exports. All other settings and assets are inherited from V2.1.8.

# V2.1.8 — Unified Source Shuffle

- Shuffle is enabled for both mock questions and authorized real comments.
- For real comments, Shuffle replaces the display name and/or avatar with fictional library assets, without changing the source or comment text. The rendered heading explicitly states ชื่อแทน, ภาพแทน, or , including exported images. Do not use substitute identities as authentic attribution.
- Lock name and Lock avatar work independently for both sources. Both locks disable Shuffle. Card height is calculated from the heading and text; position and width remain unchanged.
- Source switching still clears the prior identity. Enter authorized attribution or leave the name blank for anonymity; use Shuffle for illustrative replacements. Undo can restore the previous identity.
- Deploy the full package. The service worker cache is v218. Standalone HTML is for local use; hosted ZIP is for PWA.

The notes below describe older versions; current behaviour above supersedes their identity restrictions.

# V2.1.7 — Source Switch Fix

- เลือก Source ได้ทั้งสองแบบโดยไม่ต้องล้างชื่อ/รูปด้วยตนเองก่อน
- เปลี่ยนเป็นคอมเมนต์จริง: ล้างชื่อและรูปจำลอง, ใช้ภาพแทนตัวแบบกลาง, กรอกชื่อจริงหรือเว้นว่างเพื่อไม่ระบุชื่อ
- เปลี่ยนเป็นตอบกลับความเห็นของ: เลือกชื่อและรูปจากคลังใหม่ พร้อมป้ายตอบกลับความเห็นของ
- รักษาข้อความ ตำแหน่ง ความกว้าง และสไตล์การ์ด (ความสูงอาจเปลี่ยนตามข้อความหัวการ์ด) และ Undo ได้
- อัปเดต Service Worker เป็น v217

# SC Comment Studio V2.1.6 — Smart Workflow Edition

All favicon, header and PWA icon artwork is rendered from the exact supplied `icon-source.svg`. The iOS and maskable PWA PNGs use an opaque dark background for platform cropping; the ordinary favicon and PWA icon variants preserve the master artwork's transparent corners. The editor and content logo are unchanged. Deploy the entire folder; existing Home Screen shortcuts may need to be removed and added again. Cache version: v215. The separate standalone HTML is for local preview.

## Previous release notes
# SC Comment Studio V2.1.4 — Header Icon Update

- Header now uses the existing SC app icon (`icon-192.png`), in both themes and all screen sizes.
- Header spacing, editor functionality and standard content logo remain unchanged.
- Service-worker cache bumped to v214 to refresh the deployed UI.
- Fully Package: deploy the folder contents to Vercel. Standalone HTML: local preview only; installable PWA requires the hosted package.

## Previous release notes
# SC Comment Studio V2.1.3 — App Icon & PWA Edition

## What's new
- Added custom **SC** app icon set for Chrome favicon, iPhone Home Screen, Android, and PWA.
- Added `manifest.webmanifest` for standalone app-like launch.
- Added `apple-touch-icon.png` and iOS web-app meta tags.
- Added `sw.js` service worker for basic offline asset caching.
- Updated page title to `SC Comment Studio V2.1.3`.

## Icon files included
- `favicon.ico`
- `favicon-16x16.png`
- `favicon-32x32.png`
- `favicon-48x48.png`
- `apple-touch-icon.png` (180×180)
- `icon-192.png`
- `icon-512.png`
- `icon-maskable-192.png`
- `icon-maskable-512.png`
- `icon-source.svg`

## iPhone / iPad Home Screen
1. Deploy the site or open the hosted URL in Safari.
2. Tap **Share**.
3. Tap **Add to Home Screen**.
4. Confirm the name `SC Comment`.
5. Open from the Home Screen icon.

### Result
- The app opens in a more app-like, standalone view.
- Safari's standard top URL bar is reduced/hidden in standalone launch.
- The Home Screen icon uses the custom `SC` icon from `apple-touch-icon.png`.

## Chrome / Desktop
- Chrome tab uses `favicon.ico` / PNG favicon files automatically.
- Install support uses `manifest.webmanifest`.

## Files changed from V2.1.2
- `index.html`
- `README.md`
- `TEST_REPORT.md`
- Added all icon files
- Added `manifest.webmanifest`
- Added `sw.js`

## Important note
Safari on iOS does **not** allow a website to automatically pin itself to the Home Screen. The user must still manually choose **Share → Add to Home Screen**.

## Visual design note
The new icon is an original **SC** mark inspired by the energetic dual-color layering often seen in short-video apps. It is **not** an exact TikTok logo copy.

## V2.1.6 — Smart Workflow Edition
- On mobile/tablet, selected Comment Editor is placed at the top of the lower scrollable pane; desktop keeps it first in the inspector. Blue border highlights the editor. Transform and Appearance & avatar are collapsed by default.
- `identity-library.js` embeds all 50 supplied fictional labels and 50 cropped avatar images. `avatars/` contains individual JPEG files (192×192); artwork is taken from the two supplied grids, normalized to square and clipped to a circle by the renderer. No AI API or network request is required to generate identities.
- Shuffle is a single button for mock questions: changes name and avatar, with independent Lock name / Lock avatar options. Explicit names in batch input are retained; names/avatars are selected without reuse where available, but repeats are possible once the pool is exhausted or identities are explicitly repeated. Changing label length can change automatic card height. Actual comment identities are not randomized. Mock questions remain marked as such on the exported artwork.
- Existing upload/remove avatar, procedural styles and font controls are under Appearance & avatar. Source remains selectable for authorized real comments. To change a mock card to real, first enter the real username and remove the built-in avatar or replace with an authorized image.
- Deploy the entire extracted folder, including identity-library.js, index.html, app.js and sw.js. Service-worker cache namespace is updated to v216; network-first loading with offline fallback. If old PWA persists, reopen online or refresh; existing Home Screen icon does not need changing.
- Standalone HTML embeds code, standard logo, identity library and icon; use the ZIP for hosted PWA functionality. Existing personal template settings are not reset.


- ปรับตำแหน่งเริ่มต้นของคอมเมนต์ให้เยื้องซ้ายเล็กน้อย เพื่อลดการบังพื้นที่ด้านขวา


- เพิ่มปุ่ม Position แบบพิเศษ “วางใต้โลโก้” เป็นปุ่มแรก สีส้ม และจะใช้งานได้เมื่อมี Canvas logo อยู่บนหน้าเท่านั้น


## V2.1.22 — Group Shuffle & Collapsible Layers
- Layers ใช้เมนูพับ–เปิด และพับเป็นค่าเริ่มต้น
- Shuffle G. สุ่มชื่อ/ภาพทุกคำถามที่ไม่ล็อกในโปรเจกต์ โดยไม่เปลี่ยนข้อความ พิกัด ความกว้าง หรือองศา ความสูงปรับตามข้อความหัวการ์ด
- Lock name / Lock avatar / Lock object มีผลต่อการสุ่ม; Undo ย้อนทั้งกลุ่มในครั้งเดียว
- คำถามที่สุ่มเป็นกลุ่มแสดงหัวคำถามตัวอย่าง หรือปกปิดตัวตนสำหรับความคิดเห็นจริง เพื่อให้แยกแหล่งที่มาได้ในภาพส่งออก
- ปุ่ม Shuffle เดิมยังอยู่; Layout และ Transform ไม่เปลี่ยน

## V2.1.24 — Library update
- 150 labels (50 existing + 100 new; groups 35/35/30).
- 100 avatars (50 existing illustrations + 50 supplied photo illustrations). Photo pool is available for disclosed sample questions only; real-source Shuffle uses original illustrated avatars.
- Sample questions and substituted identities are visibly identified in the rendered card and exports. No age-based matching is used.
- Other editor controls unchanged.

## V2.6.6 — WordArt Creative Upgrade

Native WordArt mode only; Single/Compose, Caption, Visual Studio, identity shuffle and standalone legacy route remain unchanged.
- Logo System defaults to smaller centered Q&A; choose Go!!, Printing Solutions, local upload, or none. Size/X/Y/opacity and visibility are independently adjustable. Master artwork uses the supplied JPEG with background removal at render time; the two program logos reuse the existing transparent PNGs.
- 30 typography presets (15 retained + 15 creative layouts); dynamic line size, alignment, font pairing, emphasis and decoration. Optional per-line font/scale/italic overrides, with automatic fallback fonts. Creative styles may split a single long line at Thai word boundaries, and explicit newlines are preserved.
- 38 background presets including solid, gradient, custom solid, transparent; separate 10 textures and 14 overlays, each with intensity, color and scale, and local or permanent image layers. Transparent mode omits background, tint, fade, texture and full-canvas overlay to retain alpha. Subject, logo, WordArt and enabled foreground hook elements remain. Checkerboard is preview-only.
- Collapsible settings, advanced typography, desktop Hide Settings, existing mobile Preview/Edit.
- Permanent asset folders are documented in [assets/README.md](assets/README.md). The Vercel build automatically indexes files. Local uploads remain session-local and never upload to GitHub. GitHub-backed assets are accessible from the deployed site, so only add photographs approved for public/site use.

### V2.6.7 — WordArt Quick Workflow
- Write the headline, choose WordArt or shuffle, choose a person, check readability and export. All setting accordions start closed; the text and primary actions stay visible. Subject Library appears above Background; Quality Check is fixed in the WordArt top bar.
- Native mode only shows the Somchai permanent library; images uploaded in-browser are added to the same temporary library and do not modify GitHub. The sample poses and other folders are retained in source, but hidden in native mode.
- 12 compact circular color palette presets with intensity and original/reset. Applies to editable typography and background palette while keeping Transparent unchanged. Reference Style Cloner is in the folded color settings.
- Vercel builds 320 px alpha WebP thumbnails using Sharp. For local static hosting install dependencies (`npm install`) then run `node scripts/build-wordart-assets.cjs`; thumbnails are generated into `assets/wordart-thumbs/` and intentionally ignored in Git. Original transparent PNGs are untouched and used for output.

### V2.6.8 — Cover Direct Move
- WordArt mode is now labeled Cover; shared mode and export buttons use stable sizes, and browser tab title matches the release.
- BG-Preset covers the full canvas (including Transparent); BG-Obj is a separate single image layer drawn behind the subject, with scale, position and opacity. Transparent remains transparent outside the object. Upload from the editor or add permanent files to assets/bg-obj/. Its asset manifest and WebP thumbnail are generated on deployment.
- In Preview, select คน or BG-Obj, drag the chosen layer within the artwork (mouse/touch), or scale it using − / +. Arrow keys also move the focused canvas layer; Shift+Arrow moves by 5%. Sliders update in Edit without an extra mode switch.
- Export waits for the selected original subject and object, not thumbnails. Guide overlays and controls are not exported.
