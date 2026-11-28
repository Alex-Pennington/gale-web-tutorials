# Progress

## 2026-11-28

Session: interactive, gale-web-tutorials Ground Zero player.

### What changed

- `src/components/GroundZeroPlayer.tsx`: rebuild the markup lost when the component was copied from the Gemini chat page (closing tags, template-literal backticks, "Use code with caution." lines). Add a Member / Keymaster track toggle, a crossover link on crossover frames, and a plain-screen renderer that types out a frame's storyboard screen text.
- `src/data/groundZeroStoryboard.ts`: generated from greybeard-ale `tutorial/storyboards/ground-zero.json` (feat/tutorial-cards). Member track STA-B, 15 frames; keymaster track NCS-A, 16 frames. Do not edit by hand.
- `scripts/import-storyboard.mjs`: regenerates the data file from the storyboard. Run `node scripts/import-storyboard.mjs <path to ground-zero.json>`. Holds the per-frame mascot pose, technician tip and animation type.
- Merge feat/ground-zero-keymaster into main and push main to origin.

### Verified

- `npm run lint` (tsc --noEmit): exit 0.
- `npm run build` (vite build): exit 0.
- Server-side render of every frame of both tracks at beat ticks 0, 2 and 4 with `npx tsx`: 93 renders, 0 problems.
- Both tracks viewed on the dev server (`npm run dev`, port 3000) and approved by Alex.

### Next

- Keymaster technician tips are written from each frame's action and motion notes; review them against the core when the storyboard is final.
- Re-run the import when greybeard-ale changes `ground-zero.json`.
- `vite.config.ts:22` uses `__dirname`, which Vite warns is unsupported by the native config loader; replace with `import.meta.dirname`. Not filed.
