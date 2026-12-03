# Daily Fitness

A dependency-free, mobile-first workout tracker. No accounts, backend, packages or build process.

## Use

Enable GitHub Pages under Settings → Pages → Deploy from a branch → main → /(root) → Save.

On the published site, choose your profile. The app opens today's session using your device's local calendar. Tick off exercises, optionally record the lowest reps achieved across sets and added weight (kg), and record difficulty and pain. Timed exercises use minutes or seconds instead of reps. Record next-morning symptoms on the original session date.

Your scheduled programme never changes automatically. A temporary gentle-recovery alternative is available, and you can return to the planned session. Targets are suggestions, not prescriptions.

## Progression

- Easy + explicitly pain-free + target reps achieved: add one rep per set, up to the exercise's configured ceiling.
- At that ceiling, for exercises with added load, suggest an optional 0.5 kg increment and reset reps. Otherwise repeat or choose a suitable harder variation.
- Good: repeat. Too hard or reps below target: reduce reps.
- Mild discomfort or unassessed pain: hold targets.
- Increasing, sharp or unmanageable pain, or worse symptoms the following day: reduce the next target; skip the exercise if symptoms persist. Do not train through pain.
- Lower-body rehabilitation exercises, mobility and walking do not automatically increase in difficulty.

## Add another person

Edit `programmes.js`. The `profiles` array contains a single generic profile named "Me". Each profile has a unique ID, name, Monday anchor, one or more seven-day weeks (Monday–Sunday), and an optional recovery session ID (currently every profile must specify one). Define additional sessions in `sessions` and exercises in `exercises` as needed. Profiles have independent history and progression.

An exercise tuple contains name, set count, starting target, rep ceiling, units, whether automatic progression is enabled, and instructions. The profile and programme definitions are public; do not include identifying medical details in source.

## Storage and privacy

All workout records are kept in the current browser's localStorage. There is no login, server-side logging or cross-device synchronisation. Export JSON backups from the app. Import/restore is not implemented yet. The service worker caches the app for offline use after first successful loading over HTTPS. Browser storage may be cleared by the browser or user.

## Development

Serve locally with `python -m http.server 8000`, then open http://localhost:8000. No installation needed.

- `programmes.js`: fixed profiles, exercises and weekly schedules
- `core.js`: pure date, schedule and progression functions
- `app.js`: interface, local storage and feedback handling
- `index.html`: layout and styling
- `sw.js`, `manifest.webmanifest`: offline/installation support

Run `node tests.cjs` to check the core logic.

This is a general training aid, not a clinically validated rehabilitation programme. Consult a physiotherapist for persistent pain.
