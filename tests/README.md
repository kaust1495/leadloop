# Browser checks

Playwright scripts that drive `index.html` in Chromium. They test the real app, not mocks.

```bash
bash tests/run_all.sh        # starts a local server on :8765, runs everything (~8 min)
```

Needs Node 18+, `npm i -g playwright && npx playwright install chromium`, python3 and `pdfinfo` (poppler).

| Script | Covers |
|---|---|
| `regression.js` | Home, routes and deep links, all 8 roles, manual QR entry, pickup → yard → dispatch → gate → settlement with exact ±5% boundaries, payments, duplicates, reset, storage failure. |
| `stress.js` | Rapid tour start/stop, button hammering, double-click saves, tour during a hands-on run, every role × view, every control-room tab. |
| `try-it-yourself.js` | Every button on the Try it yourself screen lands on a real screen with data. |
| `bottom-bar.js` | The tour's bottom bar ends when the logo, How it works, Demo or the role button is pressed; no other screen has a bar. |
| `voice-modes.js` | Voice behaviour with a stand-in speech engine that stays silent until a tap, like real browsers. |
| `tour-timing.js`, `story-timing.js` | Measured length of the tour and the story with and without a voice. |
| `demo-data.js` | The sample data is dated to today and refreshes; a worked-on copy is kept. |
| `qr-stickers-page.js` | The 16-sticker jury page, its codes, and a one-page A4 print. |
| `screen-sizes.js` | No overflow or errors at 360, 375, 390, 430, 768, 1024, 1366, 1440, 1920 px. |

Screenshots and PDFs go to `tests/out/` (ignored by git). The speech tests use a stand-in engine because headless Chromium has no voices: real voices still need a listen on the presenting device.
