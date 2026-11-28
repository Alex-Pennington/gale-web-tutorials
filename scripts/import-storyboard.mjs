#!/usr/bin/env node
// Regenerates src/data/groundZeroStoryboard.ts from the greybeard-ale storyboard.
// Usage: node scripts/import-storyboard.mjs <path to tutorial/storyboards/ground-zero.json>
// The storyboard is the source of truth for frame text; this file only adds the
// player's extras (mascot pose, technician tip, bespoke animation) per frame id.
import { readFileSync, writeFileSync } from 'node:fs';

const src = process.argv[2];
if (!src) {
  console.error('usage: node scripts/import-storyboard.mjs <ground-zero.json>');
  process.exit(2);
}
const board = JSON.parse(readFileSync(src, 'utf8'));

// [poseId, mascotTip, visualType] per frame. visualType 'screen' draws the
// storyboard's own screen text; anything else is a bespoke animation.
const EXTRAS = {
  M01: ['plug-cable', 'Power up the box from the sealed can and lock in your MARS callsign.', 'setup'],
  M02: ['point-screen', 'Your station fingerprint is born on-box—never uses I, O, 0, or 1.', 'keygen'],
  M03: ['point-screen', 'One step down! Follow the seven-step checklist to get on the net.', 'checklist-start'],
  M04: ['usb-drive', 'Only your public card goes over the air—your private key stays inside.', 'card-send'],
  M05: ['point-screen', 'Held does not mean trusted yet—verify the fingerprint before trusting!', 'card-receive'],
  M06: ['thumbs-up', 'Human voice authentication: read all four phonetic groups aloud!', 'voice-read'],
  M07: ['point-screen', 'Spaces do not matter—all four groups match, marking the card checked.', 'card-check-ok'],
  M08: ['plug-cable', 'Branch drill: a single typo (HW3E vs HW3C) rejects safely with zero state change.', 'card-check-err'],
  M09: ['point-screen', 'The software never auto-trusts anyone—you explicitly decide authority.', 'keymasters-wait'],
  M10: ['plug-cable', 'Branch drill: refusing key tape still allows signed plain-text traffic!', 'keymasters-refuse'],
  M11: ['thumbs-up', 'Fingerprint is never pre-filled—re-typing confirms deliberate operator intent.', 'keymasters-accept'],
  M12: ['usb-drive', 'At a rally point, STA-C verifies directly off NCS-A’s screen (IN PERSON).', 'in-person'],
  M13: ['usb-drive', 'Meanwhile NCS-A seals the DRILL tape for STA-B and STA-C. Switch to the Keymaster track to see how.', 'tape-issue'],
  M14: ['point-screen', 'Parts can arrive out of order over HF/VHF—the box reassembles them automatically.', 'tape-parts'],
  M15: ['thumbs-up', 'Mission accomplished! Steps 2, 3, and 6 tick off automatically.', 'tape-open'],
  K01: ['plug-cable', 'A keymaster box starts like any other. The role comes from what you do next.', 'screen'],
  K02: ['point-screen', 'This fingerprint is the one every member will ask you to read aloud.', 'screen'],
  K03: ['point-screen', 'Keeping a card trusts nothing yet. Check it by voice next.', 'screen'],
  K04: ['usb-drive', 'Send your own card back, then read your fingerprint to them.', 'screen'],
  K05: ['thumbs-up', 'Both sides read. You seal only to a card you have checked.', 'screen'],
  K06: ['point-screen', 'Leave "accept as keymaster" at N. Only checked cards get sealed tapes.', 'screen'],
  K07: ['usb-drive', 'No radio here: load the card from the stick and check face to face.', 'screen'],
  K08: ['point-screen', 'Only the member can accept a keymaster. Nothing can name one for them.', 'screen'],
  K09: ['usb-drive', 'One tape, one sealed copy per member. Handouts go onto the stick.', 'screen'],
  K10: ['plug-cable', 'Branch drill: no card means no tape. STA-D starts with a card and a voice check.', 'screen'],
  K11: ['plug-cable', 'Every sealed copy and part waits for its own y. Nothing keys on its own.', 'outbox-y'],
  K12: ['usb-drive', 'The handout opens nothing until STA-C accepts NCS-A.', 'screen'],
  K13: ['point-screen', 'Requests for missing parts pool into one send.', 'screen'],
  K14: ['plug-cable', 'Branch drill: a part asked for after two sends is flagged. Check the radio path first.', 'screen'],
  K15: ['thumbs-up', 'The member reads the 4-character check back, confirming the tape loaded.', 'screen'],
  K16: ['thumbs-up', 'This box holds every tape it made. Back it up and keep it offline.', 'screen'],
};

const tracks = {};
const missing = [];
for (const [key, track] of Object.entries(board.tracks)) {
  tracks[key] = {
    station: track.station,
    frames: track.frames.map((f) => {
      const extra = EXTRAS[f.frame];
      if (!extra) missing.push(f.frame);
      const [poseId, mascotTip, visualType] = extra ?? ['point-screen', f.beat, 'screen'];
      return {
        id: f.frame,
        number: f.frame,
        title: f.beat,
        airStatus: f.on_the_air ? 'on the air' : 'nothing on the air',
        isBranch: f.branch,
        isCrossover: f.crossover,
        formHeader: f.screen_title,
        formCode: f.screen_id,
        screen: f.screen,
        helpLine: f.help_line,
        who: f.who,
        action: f.action,
        motion: f.motion,
        source: f.source,
        poseId,
        mascotTip,
        visualType,
      };
    }),
  };
}
const stale = Object.keys(EXTRAS).filter(
  (id) => !Object.values(tracks).some((t) => t.frames.some((f) => f.id === id)),
);
if (missing.length) console.warn(`no player extras for: ${missing.join(' ')} (using the plain screen)`);
if (stale.length) console.warn(`extras for frames no longer in the storyboard: ${stale.join(' ')}`);

const out = `// GENERATED by scripts/import-storyboard.mjs from greybeard-ale
// tutorial/storyboards/ground-zero.json. Do not edit by hand; edit the
// storyboard (or the EXTRAS table in the script) and re-run the import.

export type PoseKey = 'usb-drive' | 'point-screen' | 'plug-cable' | 'thumbs-up';

export type TrackKey = 'member' | 'keymaster';

export interface StoryboardFrame {
  id: string;
  number: string;
  title: string;
  airStatus: 'nothing on the air' | 'on the air';
  isBranch: boolean;
  isCrossover: boolean;
  formHeader: string;
  formCode: string;
  screen: string;
  helpLine: string;
  who: string;
  action: string;
  motion: string;
  source: string;
  poseId: PoseKey;
  mascotTip: string;
  visualType:
    | 'screen'
    | 'setup'
    | 'keygen'
    | 'checklist-start'
    | 'card-send'
    | 'card-receive'
    | 'voice-read'
    | 'card-check-ok'
    | 'card-check-err'
    | 'keymasters-wait'
    | 'keymasters-refuse'
    | 'keymasters-accept'
    | 'in-person'
    | 'tape-issue'
    | 'outbox-y'
    | 'tape-parts'
    | 'tape-open';
}

export interface StoryboardTrack {
  station: string;
  frames: StoryboardFrame[];
}

export const GROUND_ZERO_TITLE = ${JSON.stringify(board.title)};

export const GROUND_ZERO_NOTES: string[] = ${JSON.stringify(board.notes, null, 2)};

export const GROUND_ZERO_TRACKS: Record<TrackKey, StoryboardTrack> = ${JSON.stringify(tracks, null, 2)};
`;
writeFileSync(new URL('../src/data/groundZeroStoryboard.ts', import.meta.url), out);
console.log(
  Object.entries(tracks)
    .map(([k, t]) => `${k}: ${t.frames.length} frames`)
    .join(', '),
);
