# Local verification

Verified in this build session on 2026-12-02.

- Headless Google Chrome, 1280×800: title, planted twelve beds, watered, cleared problems, advanced six days, verified golden crop growth and a paid carrot harvest, captured a mixed-stage garden, harvested more crops, bought a wide can, finished day 30, and replayed.
- Final test run: no JavaScript page errors; score 561 = harvest value 280 + remaining coins 281. Result screen and replay worked. Mobile viewport 390×844 had no horizontal overflow; desktop document fit within 800 pixels.
- Simulation assertions passed for persistent moisture, growth, pest stunting and clearing, harvest accounting, 3×3 watering, bed unlocks, fertilizer, two-day golden window, and season end.
- All three screenshots are unedited browser JPEG captures at 1280×800, each below 256 KiB. The cover is the active garden.
- JavaScript syntax checks passed. The vendored dossier helper exactly matches the kit.
- Two fresh output directories were packaged with `/root/autodl-tmp/node22/bin/node main.ts`, `MAKEFUN_OUTPUT_DIR` set, and a ten-second subprocess timeout. Both exited 0 in 0.228 and 0.295 seconds. Recursive diff found no differences.

Reproduce the browser check with a local preview server running, Python Playwright installed, and `/usr/bin/google-chrome` available: `python checks/play.py`. Run the simulation checks with `node checks/simulation.mjs`.
