# SC Comment Studio V2.6.5 — Native WordArt mode

- PASS: one same-document mount, Single/Compose/WordArt switch, retained editable cover state and original comment, isolated DOM IDs, initial text import plus explicit replacement, Unicode cap, shared header export/reset, mobile Preview/Edit text/image navigation, 13 fonts/15 styles, 5 ratios, face heuristic, Remix, materials/backings, viral effects and QA-independent full-resolution PNG. Tested with Node VM DOM adapter and @napi-rs/canvas (not a real browser).
- PASS: standalone rendering suite, node syntax, unique index IDs, source-generated assets, git diff check. Standalone WordArt source and Caption/Visual/Shuffling modules unchanged; app.js changes are three mode guards to stop hidden Comment canvas rendering/keyboard shortcuts.
- Browser Chromium binary is missing in local environment. Real browser layout, iPhone/Safari, actual native share/download and installed PWA update remain unverified.

# SC Comment Studio V2.6.4 — WordArt integration

- Original V2.6.3 source modules app.js, caption.js, social-caption.js, visual-studio.js, visual-motion.js, visual-prores.js and libraries are byte-identical. Only index launcher/version, PWA cache, documentation, new standalone cover page, launcher and tests changed.
- PASS: node syntax checks; tests/wordart-v264.cjs (desktop/mobile link wiring and target, no source object mutation, only question text, UTF-8 and emoji, blank fallback, length cap, fragment removal, cache manifest, Canvas rendering for all 5 ratios, 15 styles, 5 materials, 4 backing settings, 3 hooks, face heuristic, Remix, QA modes and full-color 1080×1920 PNG byte equality).
- Two historical suites full-mp4-v258.cjs and pro-knowledge-v261.cjs fail identically on the unmodified V2.6.3 baseline (old cache-busting strings and old Pro topic key API). Not introduced by V2.6.4.
- Real browser interaction, physical iPhone/Safari, installed PWA and actual native download/share are not covered by the Node Canvas mock; Chromium executable is unavailable in the local test machine.

# SC Comment Studio V2.1.24 — Library Update
Base: V2.1.23 full package. Added 100 labels and 50 cropped photo illustration assets; retained 50 original labels and 50 original avatars. Names stored in four groups (50/35/35/30); no demographic matching. Photo pool used only for visibly labeled sample questions. Real-source Shuffle uses illustrated replacement avatars and visible disclosure.

## Tests executed
- Node syntax check: app.js and identity-library.js — PASS.
- test_library_update.py — PASS: 150 unique names, 100 avatar entries, source-specific pools, visible disclosures, no page errors.
- test_group_shuffle.py — PASS on Chromium 390×844, 768×1024 and 1440×900: group shuffle, lock, undo/redo, layer collapse, PNG and ZIP export.

## Not tested
Physical iPhone/Safari, live Vercel deployment, and offline PWA update after deployment. Existing workspace/position controls were not changed or independently re-tested in this update.

## V2.6.6 Creative Upgrade
- PASS Node canvas suite: 30 styles, 15 distinct creative PNG hashes, mixed line font and scale, 5 aspect ratios, existing material/backing/hook rendering, logo geometry and pixels, true transparent PNG alpha, exact custom solid color, each texture/overlay renderer, Hide Settings, mode retention, QA-independent PNG.
- PASS legacy standalone V2.6.4 rendering suite, generated JavaScript syntax, diff check, static asset manifest builder.
- Real browser/mobile Safari visual interaction remains manual verification: environment Chromium executable is missing. Fonts downloaded online depend on network availability; Thai embedded fallbacks remain.

## V2.6.7 Quick Workflow
- PASS native WordArt regression (Node VM + Canvas): default/reset transparent, all menu accordions initially closed, compact 12-tone palette plus restore/original, intensity at 0%, transparency/selected WordArt preserved, Somchai-only library with 36 real assets, lazy preview metadata, full original selected before export, no grid rebuilding on selection, 30 styles, 5 ratios, quality score and clean PNG export.
- PASS standalone legacy regression; syntax and git diff check.
- Asset builder: 36 original transparent PNGs (~302 MiB) retained unchanged; 36 RGBA WebP thumbnails <=320 px, 480 KiB total. Original files load only on selection, in-memory cache limited to 3 decoded source images; cached immutable thumbnails use cache-first service-worker policy.
- Color dots apply a palette to editable typography, badge, color/texture/overlay controls (not a destructive filter on personal photos). Reference upload remains available.
- Real browser layout and device-specific performance still require physical/interactive verification; the local Chromium launcher lacks the executable.

## V2.6.8 Cover / BG-Obj / Direct Move
- PASS native regression suite: independent BG-Preset/BG-Obj, transparent alpha with BG-Obj, opacity, background object and person dragging by normalized preview coordinates (touch-pointer simulation), X/Y slider synchronization, quick scale controls, original PNG readiness guard, all existing 30 styles and export.
- PASS asset builder with temporary transparent PNG in assets/bg-obj/ (manifest entry + 320px thumbnail; test original and derivative removed afterward); legacy standalone rendering suite, generated ID uniqueness, syntax, git diff checks.
- Header mode button sizes are fixed equally at every breakpoint. Internal WordArt IDs remain unchanged to preserve state/module compatibility.
