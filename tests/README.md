Optional developer tests: Python + playwright + Pillow + Chromium at /usr/bin/chromium. Run python tests/test_workspace.py and python tests/test_batch_export.py. Tests use simulated localStorage and Share API; native iOS not tested. Browser snapshots and exports saved in /tmp.

V2.6.4: run node tests/wordart-v264.cjs. The launcher/source tests need only Node; install @napi-rs/canvas in the developer environment to include the optional Canvas raster checks. No runtime dependencies are added to the app.
