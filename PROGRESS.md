# Progress

## 2026-12-12

Session: scoped worker, dependency upkeep.

### What changed

- `package.json`, `package-lock.json`: remove the unused `esbuild` devDependency (nothing in the repo imports it; its 0.25.12 pin conflicted with vite 8.4's optional peer `esbuild ^0.27 || ^0.28` and broke `npm ci`, issue #5). Take in-range updates: vite 8.4.2, @vitejs/plugin-react 6.3.1, @types/node 22.20.8.
- `vite.config.ts`: replace `__dirname` with `import.meta.dirname`.
- Not taken (majors): lucide-react 1.x, motion 15, @types/node 26.

### Verified

- `rm -rf node_modules && npm ci` (no `--legacy-peer-deps`): exit 0.
- `npm run lint`: exit 0. `npm run build`: exit 0, no `__dirname` warning.
- `node scripts/import-storyboard.mjs` against greybeard-ale origin/main `ground-zero.json`: member 15 frames, keymaster 16 frames; `src/data/groundZeroStoryboard.ts` unchanged, so it is current.

### Next

- Review the major bumps (lucide-react 1.x icon renames, motion 15 API changes, @types/node 26 vs the Node runtime in use) in their own change.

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
