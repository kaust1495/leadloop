# LeadLoop Checkpoint

**A working demo of a QR checkpoint for dead e-rickshaw batteries.** One QR sticker follows each battery from a scrap vendor to a registered recycler. It is scanned and weighed three times, and every payment on the way is recorded.

- **Live demo:** https://robinhood-leadloop.vercel.app/
- **Status:** demo MVP for the Sankalp by SFL Climate Edition 2026 grand finale. All data is dummy sample data kept in your own browser. It is not production software and moves no real money.

## The idea in one minute

Dead e-rickshaw batteries leak lead because nobody collects, checks or proves them. A driver sells a dead battery for cash, the scrap vendor keeps no record, and speed and cash send it to an illegal smelter. Licensed recyclers sit idle and producers cannot see what became of the batteries they must take back.

LeadLoop adds the missing check at the moment the battery leaves the driver:

| Scan | Who | What happens |
|---|---|---|
| **1 · Pickup** | Partner scrap vendor | Sticks a QR on the battery, weighs it, photographs it and the label, pays the driver by UPI. |
| **2 · Yard weigh-in** | LeadLoop yard (inside a recycler's licence) | Re-weighs it. The weight must match pickup within ±5%. The scrap vendor is paid the same day, on the recycler's behalf. |
| **3 · Recycler gate** | Registered recycler | Re-weighs it again (±5% against the yard). Once a truckload is fully checked, a settlement statement is issued and the recycler repays LeadLoop plus a fee. |

LeadLoop is a neutral checkpoint: it keeps the evidence trail. **Registered recyclers generate EPR certificates; LeadLoop does not issue or trade them.**

## What you can do in the demo

Open the live site. The home page has:

- **A 20-second game** that moves one battery Driver → Pickup → Yard → Gate with the app's own rules, and catches a swapped (lighter) battery at the gate.
- **See how the app works:** a ~30-second tour with a voice: one battery through the scrap vendor, yard, recycler and control-room screens. Nothing is saved.
- **Watch the one-minute story:** eight narrated beats in English or Hindi.
- **Try it yourself:** every role and screen one tap away, on sample data you can change and reset.
- **Why LeadLoop:** the problem, the checkpoint, a follow-the-money calculator and the evidence, each figure tagged as research, model, target, projection, built or not built.
- **Role chips:** open the app as a scrap vendor, dealer, yard, recycler or the LeadLoop control room.

### Links

| Link | Opens |
|---|---|
| `/` | Home |
| `/#tour` | The ~30-second tour (this is the QR on the pitch deck) |
| `/#screens` | The same tour |
| `/#story` | The one-minute story, paused |
| `/#explore` | Why LeadLoop |
| `/#try` | Try it yourself |
| `/#LL-0021` | A sticker deep link: asks for a role, then opens that battery |

Sticker links work for `LL-0001` to `LL-0032`. A fresh sticker opens the pickup form for a scrap vendor; a used one opens its custody trail.

### Demo users

| ID | Role | What they do |
|---|---|---|
| V-101, V-102 | Scrap vendor | Pickup form, payouts |
| D-201 | Dealer (phase 2) | Tag a take-back at an exchange |
| Y-01, Y-02 | LeadLoop yard | Weigh-in, dispatch a truckload |
| R-301, R-302 | Registered recycler | Gate check, settlement statements |
| A-01 | LeadLoop control room | Alerts, cash, partners, monthly report, audit log, corrections, QR stickers |

## The numbers the demo uses

These come from the finale deck and are fixed in the code. Do not change them casually.

- Driver paid the local rate, **₹60–62/kg**, by UPI. Target: 15 minutes or less.
- Scrap vendor paid **₹67/kg + ₹2/kg match = ₹69/kg of yard weight**, the same day, on the recycler's behalf (₹2,070 for a 30 kg battery).
- Recycler repays that amount **plus ₹4/kg** (₹120 for 30 kg), about 10 days after its gate check.
- Weight tolerance **±5%** at the yard (against pickup) and at the gate (against yard). A gate shortfall over 5% comes off the scrap vendor's next payout.
- **₹10** per tagged battery (delivery-and-record allowance; a dealer's tagging fee in phase 2).
- Storage limit **90 days** (CPCB, July 2026); LeadLoop's target is about 10 days.

## How it is built

- **One file.** `index.html` holds the HTML, CSS, JavaScript, embedded fonts, the two QR libraries (jsQR for scanning, qrcode-generator for drawing codes) and the sample data. There is no framework, no build step and no package manager. Nothing is loaded from a CDN, so the page works with no internet.
- **Hosting.** A static site on Vercel. Every push to `main` redeploys. `vercel.json` sets caching and security headers (a strict Content-Security-Policy with no external origins).
- **Data.** The sample data is embedded in the page. Each browser keeps its own copy in `localStorage` (`ll_store_v1`), so what one visitor does never changes another's copy. The starting copy is shifted forward in time on first load so "today" and "last 30 days" figures always have data. *Control room → Settings → Reset demo data* puts a browser back to the start.
- **Other storage keys:** `ll_user` (signed-in demo user), `ll_lang` (English/Hindi on the pickup form), `ll_speed`, `ll_tour_voice`, `ll_story_lang`, `ll_story_sound`.
- **Voice.** The tour and the story use the browser's built-in speech. Browsers keep a page silent until it has been touched once, so a page opened straight from a QR code shows captions first and the first tap turns the voice on.

## What's in the repo

| Path | What it is |
|---|---|
| `index.html` | The whole app. Edit this. |
| `vercel.json` | Static hosting settings and security headers. |
| `DESIGN.md` | Design system (palette, type, motion) and the jury runbook for the live pitch. |
| `AUDIT.md` | The independent audit, what was found and what was fixed. |
| `HANDOVER.md` | A short state-of-the-project note for picking the work up in a new session. |
| `tests/` | Browser checks (Playwright) that drive every route and workflow. See `tests/README.md`. |

## Run it locally

Open `index.html` in Chrome or Edge, or serve the folder (needed for phone scanning and camera access):

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

For a pitch with no internet, serve it from your laptop and open it on phones over the same Wi-Fi at `http://<laptop LAN address>:8000/`.

## Deploy

1. Push the repository to GitHub.
2. On vercel.com choose **Add New → Project → Import**, framework preset **Other**, no build command, no output directory.
3. Every later push to `main` redeploys at the same address.

## Test it

```bash
bash tests/run_all.sh     # needs Node 18+, Playwright with Chromium, python3; about 8 minutes
```

The suite covers every route and deep link, all eight roles, the full pickup → yard → dispatch → gate → settlement flow, exact ±5% boundaries, payment arithmetic, duplicate clicks, reset, English and Hindi, the tour and its voice timing, the story, screen sizes from 360 px to 1920 px, and the QR sticker page.

## QR stickers for the jury

*Control room → QR stickers* leads with a **jury set of 16 stickers** that each open something useful, with the role to choose printed on each: 6 pickup (fresh), 4 yard weigh-in, 2 recycler gate check, 4 finished trails. *Print sticker sheet* prints them on one A4 page (print at 100%, not "fit to page"). The other 16 stickers are folded under *All 32 demo stickers* and are not printed. Each code holds `<address>#LL-00NN`; set the address box to your laptop's LAN address for a no-internet pitch.

## Privacy and honesty

- No real personal data is collected or needed. Vehicle numbers are stored masked; stickers carry only a battery ID.
- Payment references are typed in. The demo records a UPI reference but initiates no payment.
- Photos in the demo are sample images or ones you add; they stay in your browser.
- Figures from the deck are labelled with their source type on the *Why LeadLoop* page. Film stills there are AI-generated and captioned as such.

## What is not built yet

Real UPI payouts; live shared records across devices; producer and lender views; dealer take-back at scale (phase 2); a production backend. The demo shows the checkpoint and its evidence trail, not a deployed operation.
