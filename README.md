# gale-web-tutorials

Operator tutorials for **MARSCOM APP**, the Modular Amateur Radio Station Communications Appliance.

**See them live: [marscom.app/tutorials](https://marscom.app/tutorials/)**

- Project index: [mars-suite](https://github.com/Alex-Pennington/mars-suite)
- Questions and problems: [mars-suite issues](https://github.com/Alex-Pennington/mars-suite/issues)

---

## What it is

A step-by-step player that walks an operator through the station's terminal, gale-web, frame by frame. A friendly technician mascot gives a tip on each frame.

It has two tracks:
- **Member:** everyday station use.
- **Keymaster:** the net control side.

## Where the content comes from

The frames are generated from the station's storyboards in greybeard-ale. Don't edit `src/data/groundZeroStoryboard.ts` by hand. Regenerate it:

```bash
node scripts/import-storyboard.mjs <path to ground-zero.json>
```

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build in dist/
```
