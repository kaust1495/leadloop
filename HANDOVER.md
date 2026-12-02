# Hand-over: LeadLoop Checkpoint

State as of 2 Dec 2026. Paste this into a fresh session to continue.

**What it is.** `index.html` (one self-contained file) is a working demo MVP of LeadLoop's QR checkpoint for dead e-rickshaw batteries: one sticker, three scans (scrap vendor pickup → LeadLoop yard weigh-in → recycler gate), money at each step, a control room. Dummy data in the browser. Live: https://robinhood-leadloop.vercel.app/ (Vercel auto-deploys every push to `main`). Repo: github.com/kaust1495/leadloop. For the Sankalp by SFL Climate Edition 2026 grand finale; the pitch-deck QR points to `/#tour`.

**Hard rules (do not break).** Single static `index.html`, no framework, no build, no CDN. Keep routes `#tour #screens #story #explore #try #LL-0001…#LL-0032`; element ids the JS uses; storage keys (`ll_user ll_lang ll_store_v1 ll_speed ll_tour_voice ll_story_lang ll_story_sound`); roles V-101 V-102 D-201 Y-01 Y-02 R-301 R-302 A-01. Numbers: driver ₹60–62/kg; scrap vendor ₹67+₹2 = ₹69/kg same day on the recycler's behalf (₹2,070 for 30 kg); recycler repays plus ₹4/kg (₹120) ~10 days after the gate; ±5% tolerance; ₹10 allowance; 90-day limit. Wording: "scrap vendor" (never "kabadiwala"); no personal names; LeadLoop never issues/earns/trades EPR certificates; keep the neutral-checkpoint footer verbatim.

**What exists now.** Home: headline, one amber button (See how the app works), a 20-second game, role chips, links to story / Try it yourself / Why LeadLoop. `/#tour` = ~30 s tour (one battery through every role on an in-memory copy; voice on by default, 1.2×; loops; the only screen with a bottom bar; ends when the logo / How it works / Demo / role button is pressed). `/#try` = free-roam hub (every role and screen, no guide bar, no voice). `/#explore` = six deck-based chapters with source tags and a money calculator. `/#story` = 8 narrated beats, EN/HI (~52 s). Control room → QR stickers = 16-sticker jury set, one A4 page. Sample data is shifted to "today" on load so tiles are never empty. Palette = deck (forest `#0F3D2A`, amber `#E8A419`); Lora headings, Bricolage, Mukta (all embedded).

**Tests.** `bash tests/run_all.sh` (Playwright). Last full run before the final push: regression 71/71, stress 10/10, try-it-yourself 32/32, bottom-bar 16/16, voice-modes 7/7, demo-data 7/7, QR page 6/6, no overflow/errors at 9 screen sizes.

**Working rules from the owner.** Answer briefly; be a sceptical partner; flag token-wasting habits; ask before any research/search whether to cap it; push to `main` once tests pass (they have approved this). The sandbox cannot reach the live site: check deploys with `gh api repos/kaust1495/leadloop/commits/<sha>/status`. The owner's `D:` drive is not connected, so deliver files with the file-send tool.

**Open items.** (1) Listen to the real voice on the presenting laptop (only timed with a stand-in). (2) "LeadLoop" pronunciation: the owner said it is "LeadLoop", neither "led" nor "leed"; the speech engine picks the vowel. (3) The film says "One scan" while the deck and site say three scans. (4) R-302 has no truck in transit in the sample data, so its gate-check demo needs a dispatch from the yard first. (5) `data/seed.json` is not in the repo; data is embedded in `index.html`.

**Not built.** Real UPI payouts, shared live records, producer/lender views, a backend. Collecting customer name/phone was considered and advised against for the demo (privacy, slower pickup).

Docs: `README.md` (what the repo is), `DESIGN.md` (design system and jury runbook), `AUDIT.md` (audit and fixes), `tests/README.md`.
