# Build report - v2.2.0 (Maths Toolkit)
Generated 2026-12-17 16:29

## Question bank check
- Deployed/embedded bank: 840 tests, 62704 questions (matches the live homepage: 62,704 / 840).
- The four crawler files hold 68,016 raw records (ssc_2026 5,135 + ssc_2025 26,343 + rrb_2025 15,239 + rrb_2024 21,299) before cross-file de-duplication; the build removed 27,767 exact duplicates and merged the older app data. The earlier "973 tests / 66,226 records" figure cannot be reproduced from any file in C:\quiz, so I could not explain it. The deployed bank was not touched.
- Bank is byte-identical to the pre-toolkit backup: True.

## Changes to existing files (small, additive)
- index.html: home card, Maths-topic entry, toolkit screen, lazy loader, `window.QB` helper, back-button hook, export/import also include `qbtk_` keys, version 2.2.0.
- sw.js: four toolkit files added to the pre-cache list, cache id bumped.
- pages.yml / apk.yml: copy `toolkit/`. ci.yml / apk.yml: run `tests/toolkit-check.js`.
- Bottom navigation (5 tabs) unchanged. Rollback copy: `C:\quiz\backup\pre_toolkit_v2.1.0`.

## Not verified here
- No browser or JavaScript runtime was available on this PC, so the UI was NOT run. JavaScript was checked for balanced syntax only; `tests/toolkit-check.js` runs real syntax checks and 400,000+ arithmetic tests in GitHub Actions.
- No Android SDK: no APK was built or checked.
- GitHub Pages deployment of this version has not happened.

See VALIDATION-REPORT.md for the mathematical validation.
