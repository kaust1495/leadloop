# LeadLoop Checkpoint — design system and jury runbook

## The idea

One battery, one QR sticker, three checkpoints (pickup, yard weigh-in, recycler
gate), and the money at each hand-off. The deck makes the business case, the film
tells the human story, and this site is the working proof.

## Colour

Taken from the finale deck and the film.

| Token | Value | Use |
|---|---|---|
| `--forest` | `#0F3D2A` | Brand surfaces: header, home, tour bar, primary buttons |
| `--hivis` | `#E8A419` | The deck's amber: the one accent (main action, sticker labels, active step) |
| `--paper` / `--paper-2` / `--card` | `#F4F1E8` / `#EAE5D6` / `#FFFDF8` | Light reading surfaces |
| `--ink` / `--muted` | `#101A15` / `#46564C` | Text |
| `--brick` | `#8E3A2B` | Problems and harm only (the deck's red) |
| `--red`, `--blue`, `--saffron` | as in `:root` | Status: flagged, informational, waiting |

Rules: amber marks the one thing to press or the current step, never decoration.
Brick appears only for harm and failure. Status never relies on colour alone:
pips, icons and words carry it too.

## Type

| Role | Face | Where |
|---|---|---|
| Statements | Lora 700 (embedded, OFL) | Home headline, *Why LeadLoop* headings, story title |
| UI headings | Bricolage Grotesque 600–800 (embedded) | Screen titles, numbers in tiles and slips |
| Body and Hindi | Mukta 400–800 (embedded, Devanagari) | Everything you read and operate |
| Labels | System monospace | Table headers, record labels, kickers |

All fonts are inside `index.html`, so nothing loads from the network.

## Logo

A loop arrow (amber) around a battery with a tick (cream on forest): one battery,
checked and kept in the loop. Wordmark: Lora, "Lead" in cream and "Loop" in amber.
Used in the header, the browser tab icon and the in-app phone mock-ups.

## Illustration

- Line art for the three stations (`PLATE.pickup`, `PLATE.yard`, `PLATE.gate`)
  and the role icons (`ICON.*`): one stroke weight, rounded caps, amber for the
  sticker.
- Film stills in *Why LeadLoop* are AI-generated and captioned as such. Their
  subtitles (which carry character names) are cropped out.
- No decorative shapes. A drawing is used only where it says what happens at a
  step.

## Motion

- Tour progress bar fills over the step's length. Screens change by state, not
  animation.
- The money calculator's cards fade up in order (0.35 s, staggered 80 ms).
- Everything honours `prefers-reduced-motion`. No autoplaying audio: the voice
  waits for a tap when the browser asks for one.

## Components

Buttons (`.btn`, `.btn.hv`, `.btn.sec`, `.btn.ghost`), the paper `slip` for money
and manifests, `sheet` for records, the custody `track`, status marks (`mk`, `st`),
tiles (`tilem`), and the guided bar (`demobar`, `tourbar`). Tap targets are at
least 44 px.

---

## Jury runbook

### The 12-minute slot

| Minute | What | Where |
|---|---|---|
| 0–2 | Film | Separate video file (not embedded in the site) |
| 2–11 | Deck | Last slide shows the QR to `/#tour` |
| 11–12 | Buffer | Live demo if wanted: open `/#tour` on the laptop |
| Q&A | Hands-on | Home → *Try it yourself* (`/#try`): any role or screen in one tap |

### The 40-second demo (`/#tour`)

One battery (the first fresh sticker, normally LL-0021):

1. Scrap vendor's home: the scan button.
2. Pickup: weight 30.4 kg, two photos, driver paid ₹1,850 by UPI.
3. Yard weigh-in: 30.1 kg, −1.0%, scrap vendor paid ₹2,077 (₹69/kg) the same day.
4. Dispatch onto the recycler's truck, one manifest.
5. Gate check: 29.9 kg, −0.7%, within ±5%.
6. Settlement: ₹2,077 + ₹119.6 fee (₹4/kg), due in 10 days.
7. Control room: the full custody trail of LL-0021.
8. Control room: alerts.
9. End card: *Try it step by step* or ↺ replay.

Measured: 39.8 s with a voice and 34.4 s captions-only (stand-in speech engine at
about 14 characters a second, voice rate 1.08; real voices vary). Every caption is
the sentence being spoken. Controls: ‹ › step, ❚❚ pause,
🔊 voice, 1×/1.5×/2× speed, *Exit tour*. All tour data is held in memory and
dropped on exit.

### Links to check before going on stage

| Link | Opens |
|---|---|
| `/` | Home |
| `/#tour` | The 40-second tour (deck QR) |
| `/#screens` | The same tour |
| `/#story` | The one-minute narrated story, paused |
| `/#explore` | *Why LeadLoop* |
| `/#LL-0021` | "You scanned LL-0021", then pick a role |
| `/#LL-0001` | LL-0001's custody trail (with a role signed in) |

### Offline

The page needs no network. Open the live site once on the presenting laptop
before the session, or serve the repo locally with `python -m http.server 8000`
and open `http://localhost:8000/#tour`.

### Reset

Control room → Settings → *Reset demo data*. This only affects the browser it is
pressed in. The tour never needs a reset.

### If something fails

| Problem | Do this |
|---|---|
| No voice | Tap anywhere once: browsers stay silent until the page is touched. The captions carry the whole story meanwhile |
| Venue Wi-Fi down | Use the local copy (see Offline) |
| Demo records look wrong after hands-on play | Reset demo data |
| A juror's phone opens the home page instead of the tour | Tap *See how the app works* |
| Tour stuck on a step | Press › or *Exit tour* and start again |
