export type PoseKey = 'usb-drive' | 'point-screen' | 'plug-cable' | 'thumbs-up';

export interface StoryboardFrame {
  id: string;
  number: string;
  title: string;
  airStatus: 'nothing on the air' | 'on the air';
  isBranch?: boolean;
  formHeader: string;
  formCode: string;
  who: string;
  action: string;
  motion: string;
  source: string;
  poseId: PoseKey;
  mascotTip: string;
  visualType:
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

export const GROUND_ZERO_FRAMES: StoryboardFrame[] = [
  {
    id: 'frame-01',
    number: '01',
    title: 'The can is opened',
    airStatus: 'nothing on the air',
    formHeader: 'Your station',
    formCode: 'SETUP',
    who: 'STA-B, at home after the outage',
    action: 'Types the call, presses Enter, then answers the one question with y.',
    motion: 'Open on the sealed can, lid off, screen waking. Cursor blinks before the call types in.',
    source: 'core forms/SETUP.form; gale-web README, first start',
    poseId: 'plug-cable',
    mascotTip: 'Power up the box from the sealed can and lock in your MARS callsign.',
    visualType: 'setup',
  },
  {
    id: 'frame-02',
    number: '02',
    title: 'The box makes its keys',
    airStatus: 'nothing on the air',
    formHeader: 'This station',
    formCode: 'STATION',
    who: 'STA-B',
    action: 'Waits. The screen stays until Enter.',
    motion: 'Keypair generates locally. Four groups of four resolve one beat at a time.',
    source: 'gale-web README, first start (station_card); core docs/crypto.md',
    poseId: 'point-screen',
    mascotTip: 'Your station fingerprint is born on-box—never uses I, O, 0, or 1.',
    visualType: 'keygen',
  },
  {
    id: 'frame-03',
    number: '03',
    title: 'Seven steps, one done',
    airStatus: 'nothing on the air',
    formHeader: 'Getting started',
    formCode: 'START',
    who: 'STA-B',
    action: 'Enter opens the next step.',
    motion: 'Step 1 ticks. Recurring progress device that returns at the finale.',
    source: 'core guide/START.page',
    poseId: 'point-screen',
    mascotTip: 'One step down! Follow the seven-step checklist to get on the net.',
    visualType: 'checklist-start',
  },
  {
    id: 'frame-04',
    number: '04',
    title: 'Send your card',
    airStatus: 'on the air',
    formHeader: 'Send your card',
    formCode: 'CARD_SEND',
    who: 'STA-B',
    action: 'Ctrl+Enter, one question, then y. The card goes to the out box and on the air.',
    motion: 'The card leaves as a small signed slip. Only the public half travels.',
    source: 'core forms/CARD_SEND.form; gale-web README, row 12',
    poseId: 'usb-drive',
    mascotTip: 'Only your public card goes over the air—your private key stays inside.',
    visualType: 'card-send',
  },
  {
    id: 'frame-05',
    number: '05',
    title: "Net control's card comes back",
    airStatus: 'on the air',
    formHeader: 'Cards',
    formCode: 'KEYS',
    who: 'NCS-A and STA-B, split screen',
    action: 'Nothing to press yet. NCS-A sends its own card back.',
    motion: 'Mirrors frame 04 in reverse. New card arrives dimmed: held, not trusted.',
    source: 'core docs/crypto.md, Building a net from nothing, step 3',
    poseId: 'point-screen',
    mascotTip: 'Held does not mean trusted yet—verify the fingerprint before trusting!',
    visualType: 'card-receive',
  },
  {
    id: 'frame-06',
    number: '06',
    title: 'Read it aloud',
    airStatus: 'on the air',
    formHeader: '(voice)',
    formCode: 'VOICE',
    who: 'Both operators, on voice',
    action: 'No keys. This is the trust step: a voice the member knows.',
    motion: 'Leave the screens. Speech groups light up one per breath as heard.',
    source: 'core docs/crypto.md, station card & step 4',
    poseId: 'thumbs-up',
    mascotTip: 'Human voice authentication: read all four phonetic groups aloud!',
    visualType: 'voice-read',
  },
  {
    id: 'frame-07',
    number: '07',
    title: 'Check the card',
    airStatus: 'nothing on the air',
    formHeader: 'Check a card by voice',
    formCode: 'CARD_CHECK',
    who: 'STA-B',
    action: 'Types the fingerprint as heard, leaves keymaster at N, Ctrl+Enter.',
    motion: 'Typed groups line up under held groups and match. Card turns bright green.',
    source: 'core forms/CARD_CHECK.form',
    poseId: 'point-screen',
    mascotTip: 'Spaces do not matter—all four groups match, marking the card checked.',
    visualType: 'card-check-ok',
  },
  {
    id: 'frame-08',
    number: '08',
    title: 'A wrong group changes nothing',
    airStatus: 'nothing on the air',
    isBranch: true,
    formHeader: 'Check a card by voice',
    formCode: 'CARD_CHECK',
    who: 'STA-B (branch)',
    action: 'One mistyped group. The card stays unchecked.',
    motion: 'The odd group flashes. Nothing else moves. Cut back to voice to read again.',
    source: 'core docs/crypto.md, Choosing your keymasters',
    poseId: 'plug-cable',
    mascotTip: 'Branch drill: a single typo (HW3E vs HW3C) rejects safely with zero state change.',
    visualType: 'card-check-err',
  },
  {
    id: 'frame-09',
    number: '09',
    title: 'Who waits for an answer',
    airStatus: 'nothing on the air',
    formHeader: 'Keymasters',
    formCode: 'KEYS',
    who: 'STA-B',
    action: 'j opens Keymasters. Nothing is picked automatically; the member picks NCS-A.',
    motion: 'Hold on the choice. Nothing on the box picks a keymaster for the member.',
    source: 'gale-term docs/gale-term.md, Keymasters; gale-web README, row 13',
    poseId: 'point-screen',
    mascotTip: 'The software never auto-trusts anyone—you explicitly decide authority.',
    visualType: 'keymasters-wait',
  },
  {
    id: 'frame-10',
    number: '10',
    title: 'First answer: refuse',
    airStatus: 'nothing on the air',
    isBranch: true,
    formHeader: 'Keymasters',
    formCode: 'KEYS',
    who: 'STA-B (branch, as in the drill)',
    action: 'x, one question, y. Refusal can be undone later by the same check.',
    motion: 'Plain signed messages still flow both ways while the key slot stays empty.',
    source: 'core docs/crypto.md, Ground zero & Choosing your keymasters',
    poseId: 'plug-cable',
    mascotTip: 'Branch drill: refusing key tape still allows signed plain-text traffic!',
    visualType: 'keymasters-refuse',
  },
  {
    id: 'frame-11',
    number: '11',
    title: 'Accept, after a second voice check',
    airStatus: 'nothing on the air',
    formHeader: 'Keymasters',
    formCode: 'KEYS',
    who: 'STA-B',
    action: 'a, types fingerprint again as read (never pre-filled), v, then y.',
    motion: 'Emotional peak. Slow the y. NCS-A moves from Undecided to Accepted.',
    source: 'gale-term docs/gale-term.md, Keymasters; core forms/KEYMASTER.form',
    poseId: 'thumbs-up',
    mascotTip: 'Fingerprint is never pre-filled—re-typing confirms deliberate operator intent.',
    visualType: 'keymasters-accept',
  },
  {
    id: 'frame-12',
    number: '12',
    title: 'In person at the rally point',
    airStatus: 'nothing on the air',
    formHeader: 'Accept or refuse a keymaster',
    formCode: 'KEYMASTER',
    who: 'STA-C, beside NCS-A',
    action: "Reads fingerprint off NCS-A's own screen, submits, answers y.",
    motion: 'Short parallel beat: two operators, two screens side by side. No radio.',
    source: 'core forms/KEYMASTER.form; core docs/crypto.md, Ground zero',
    poseId: 'usb-drive',
    mascotTip: 'At a rally point, STA-C verifies directly off NCS-A’s screen (IN PERSON).',
    visualType: 'in-person',
  },
  {
    id: 'frame-13',
    number: '13',
    title: 'Issue the key tape',
    airStatus: 'nothing on the air',
    formHeader: 'Issue a key tape',
    formCode: 'NET_TAPE',
    who: 'NCS-A',
    action: 'Fills the form, Ctrl+Enter, y. One sealed copy made per checked member.',
    motion: 'One 31-day tape splits into sealed copies, each locked to one member card.',
    source: 'core forms/NET_TAPE.form',
    poseId: 'usb-drive',
    mascotTip: 'NCS-A generates a 31-day DRILL tape sealed individually for STA-B and STA-C.',
    visualType: 'tape-issue',
  },
  {
    id: 'frame-14',
    number: '14',
    title: 'Each copy waits for its y',
    airStatus: 'on the air',
    formHeader: 'Out box',
    formCode: 'MSG-OUTBOX',
    who: 'NCS-A',
    action: 'y for each copy and each part, one at a time. Standing mode never keys a tape.',
    motion: 'Each y keys the radio once. Multi-part 31-day tape transmits piece by piece.',
    source: 'core guide/KEYS.page; core forms/NET_TAPE.form help',
    poseId: 'plug-cable',
    mascotTip: 'No automatic keying for key material—every single part waits for manual y.',
    visualType: 'outbox-y',
  },
  {
    id: 'frame-15',
    number: '15',
    title: 'The tape arrives in parts',
    airStatus: 'on the air',
    formHeader: 'Key tapes',
    formCode: 'KEYS',
    who: 'STA-B',
    action: 'Nothing to press. Box holds parts until all arrive (missing parts use PARTS_ASK).',
    motion: 'Parts, [1], [3] drop in out of order and lock cleanly into [1] [2] [3].',
    source: 'core guide/KEYS.page',
    poseId: 'point-screen',
    mascotTip: 'Parts can arrive out of order over HF/VHF—the box reassembles [1] [2] [3].',
    visualType: 'tape-parts',
  },
  {
    id: 'frame-16',
    number: '16',
    title: 'Open the tape',
    airStatus: 'nothing on the air',
    formHeader: 'Open a key tape',
    formCode: 'KEY_OPEN',
    who: 'STA-B',
    action: 'Ctrl+Enter opens it because NCS-A is an accepted keymaster.',
    motion: 'Key slot fills; checklist returns with steps 1, 2, 3, and 6 ticked!',
    source: 'core forms/KEY_OPEN.form; core guide/START.page',
    poseId: 'thumbs-up',
Use code with caution.
mascotTip: 'Mission accomplished! Steps 2, 3, and 6 tick off automatically.',
visualType: 'tape-open',
},
];

---

### 2. Create the Interactive CRT Guide Card Player (`src/components/GroundZeroPlayer.tsx`)

This component uses your existing `PhosphorImage` component and `MASCOT_POSES` [0.1.5], includes **Auto-Play**, **Step Scrubbing**, **Branch Filtering** (so users can toggle between the main path and the Frame 08/10 error/refusal drills), and custom animated CRT terminal screens for every single beat.

```tsx
import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { MASCOT_POSES } from '../data/mascotData';
import { GROUND_ZERO_FRAMES, StoryboardFrame } from '../data/groundZeroStoryboard';
import { PhosphorImage } from './PhosphorImage';
import { PhosphorMode } from '../utils/phosphorFilter';

interface GroundZeroPlayerProps {
  phosphorMode?: PhosphorMode;
  scanlines?: boolean;
}

export const GroundZeroPlayer: React.FC<GroundZeroPlayerProps> = ({
  phosphorMode = 'vector',
  scanlines = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [includeBranches, setIncludeBranches] = useState(true);
  const [beatTick, setBeatTick] = useState(0);

  const visibleFrames = includeBranches
    ? GROUND_ZERO_FRAMES
    : GROUND_ZERO_FRAMES.filter((f) => !f.isBranch);

  const safeIndex = Math.min(currentIndex, visibleFrames.length - 1);
  const frame = visibleFrames[safeIndex];
  const mascot = MASCOT_POSES.find((p) => p.id === frame.poseId) || MASCOT_POSES[0];

  // Sub-step animation counter (0 -> 1 -> 2 -> 3) inside each frame
  useEffect(() => {
    setBeatTick(0);
    const subTimer = window.setInterval(() => {
      setBeatTick((prev) => (prev < 4 ? prev + 1 : 4));
    }, 950);
    return () => window.clearInterval(subTimer);
  }, [safeIndex, includeBranches]);

  // Auto-advance frame when playing
  useEffect(() => {
    if (!isPlaying) return;
    const stepTimer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % visibleFrames.length);
    }, 5600);
    return () => window.clearInterval(stepTimer);
  }, [isPlaying, visibleFrames.length]);

  const goPrev = () => {
    setIsPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + visibleFrames.length) % visibleFrames.length);
  };

  const goNext = () => {
    setIsPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % visibleFrames.length);
  };

  return (
    <div className="rounded-2xl border border-[#39ff74]/30 bg-[#040a05] text-[#39ff74] shadow-[0_0_30px_rgba(57,255,116,0.08)] overflow-hidden font-mono">
      {/* Top Player Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 bg-[#08140a] border-b border-[#39ff74]/25">
        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 text-xs font-bold bg-[#39ff74] text-[#040a05] rounded">
            GUIDE CARD {frame.number} / {visibleFrames.length.toString().padStart(2, '0')}
          </span>
          <h2 className="text-sm sm:text-base font-bold tracking-tight text-[#39ff74]">
            {frame.title}
          </h2>
          {frame.isBranch && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] border border-dashed border-[#8BFFAE] text-[#8BFFAE] rounded">
              <GitBranch className="w-3 h-3" /> BRANCH DRILL
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Air Status Indicator */}
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs border ${
              frame.airStatus === 'on the air'
                ? 'border-[#39ff74] bg-[#39ff74]/15 text-[#8BFFAE]'
                : 'border-[#1fa84d]/40 bg-[#040a05] text-[#1fa84d]'
            }`}
          >
            <Radio className={`w-3.5 h-3.5 ${frame.airStatus === 'on the air' ? 'animate-pulse' : ''}`} />
            {frame.airStatus}
          </span>

          {/* Toggle Branch Frames */}
          <button
            type="button"
            onClick={() => {
              setIncludeBranches((v) => !v);
              setCurrentIndex(0);
            }}
            className={`px-2.5 py-1 rounded text-xs border transition-colors ${
              includeBranches
                ? 'border-[#39ff74]/50 text-[#8BFFAE] hover:bg-[#39ff74]/10'
                : 'border-[#1fa84d]/30 text-[#1fa84d] hover:text-[#39ff74]'
            }`}
            title="Toggle dashed branch frames (08 & 10)"
          >
            {includeBranches ? 'Branches: ON' : 'Branches: OFF'}
          </button>
        </div>
      </div>

      {/* Main Stage: Animated Terminal Viewport + Mascot Companion */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left 8 Cols: Live Animated gale-term Screen */}
        <div
          className={`lg:col-span-8 relative p-5 sm:p-6 min-h-[370px] flex flex-col justify-between bg-[#040a05] ${
            frame.isBranch ? 'border-b lg:border-b-0 lg:border-r border-dashed border-[#8BFFAE]/40' : 'border-b lg:border-b-0 lg:border-r border-[#39ff74]/20'
          }`}
        >
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between pb-2.5 mb-4 border-b border-[#39ff74]/30 text-xs">
            <span className="font-bold text-[#8BFFAE]">{frame.formHeader}</span>
            <span className="px-2 py-0.5 bg-[#0d4a21]/60 border border-[#39ff74]/40 text-[#39ff74] rounded">
              {frame.formCode}
            </span>
          </div>

          {/* Dynamic Screen Body */}
          <div className="flex-1 flex flex-col justify-center">
            <TerminalStageRenderer frame={frame} beatTick={beatTick} />
          </div>

          {/* Beat Progress Dots */}
          <div className="mt-5 pt-3 border-t border-[#39ff74]/15 flex items-center justify-between text-[11px] text-[#1fa84d]">
            <span>SOURCE: {frame.source}</span>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    beatTick >= dot ? 'w-4 bg-[#39ff74]' : 'w-1.5 bg-[#0d4a21]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Optional Scanline Overlay */}
          {scanlines && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.32)_50%)] bg-[length:100%_4px]"
            />
          )}
        </div>

        {/* Right 4 Cols: CRT Technician Mascot & Storyboard Notes */}
        <div className="lg:col-span-4 p-5 bg-[#08140a]/70 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl border border-[#39ff74]/40 bg-[#040a05] overflow-hidden p-1">
              <PhosphorImage
                src={mascot.imageUrl}
                alt={mascot.title}
                mode={phosphorMode}
                scanlines={scanlines}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-xs space-y-1.5">
              <div className="inline-block px-2 py-0.5 rounded bg-[#0d4a21] text-[#8BFFAE] text-[10px] font-bold uppercase">
                Technician Note
              </div>
              <p className="text-[#8BFFAE] leading-relaxed">{frame.mascotTip}</p>
            </div>
          </div>

          {/* Storyboard Metadata Card */}
          <div className="space-y-2.5 rounded-xl border border-[#39ff74]/20 bg-[#040a05] p-3.5 text-xs">
            <div>
              <span className="text-[#1fa84d] uppercase text-[10px] block">Who</span>
              <span className="text-[#39ff74] font-semibold">{frame.who}</span>
            </div>
            <div>
              <span className="text-[#1fa84d] uppercase text-[10px] block">Operator Action</span>
              <span className="text-[#8BFFAE]">{frame.action}</span>
            </div>
            <div>
              <span className="text-[#1fa84d] uppercase text-[10px] block">Motion Beat</span>
              <span className="text-[#7de89d]">{frame.motion}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scrubber & Playback Controls */}
      <div className="px-5 py-3 bg-[#08140a] border-t border-[#39ff74]/25 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            className="p-2 rounded-lg border border-[#39ff74]/30 hover:bg-[#39ff74]/15 text-[#39ff74]"
            aria-label="Previous card"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#39ff74] text-[#040a05] text-xs font-bold hover:bg-[#8BFFAE]"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>

          <button
            type="button"
            onClick={goNext}
            className="p-2 rounded-lg border border-[#39ff74]/30 hover:bg-[#39ff74]/15 text-[#39ff74]"
            aria-label="Next card"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setCurrentIndex(0);
              setIsPlaying(true);
            }}
className="p-2 rounded-lg border border-[#39ff74]/20 hover:bg-[#39ff74]/10 text-[#1fa84d] hover:text-[#39ff74]"
title="Restart from Card 01"
>


{/* Interactive Timeline Pills */}

{visibleFrames.map((item, idx) => (
<button
key={item.id}
type="button"
onClick={() => {
setIsPlaying(false);
setCurrentIndex(idx);
}}
className={px-2 py-1 text-[11px] rounded transition-colors ${ idx === safeIndex ? 'bg-[#39ff74] text-[#040a05] font-bold' : item.isBranch ? 'border border-dashed border-[#8BFFAE]/40 text-[#8BFFAE] hover:bg-[#39ff74]/10' : 'bg-[#040a05] text-[#1fa84d] hover:text-[#39ff74]' }}
title={${item.number}: ${item.title}}
>
{item.number}

))}



);
};
/* Renders the bespoke animated terminal screen for each of the 16 storyboard beats */
const TerminalStageRenderer: React.FC<{ frame: StoryboardFrame; beatTick: number }> = ({
frame,
beatTick,
}) => {
switch (frame.visualType) {
case 'setup': {
const typed = 'STA-B'.slice(0, Math.min(5, beatTick * 2 + 1));
return (



{beatTick === 0 ? '[SEALED CAN: LID OFF]' : '[BOX POWERED · SCREEN WAKING]'}



Station call: 
{typed}

Your MARS call, as the net knows you (STA-B). Letters, digits and -.
It can't be changed here once set, so check it before you send.
{beatTick >= 3 ? '> Set station call to STA-B? [y]' : 'Enter set the call'}


);
}
case 'keygen': {
const groups = ['P4NE', '8VJT', '3GWB', 'R6YC'];
return (


Station: 
STA-B


Fingerprint

{groups.map((grp, i) => (
<span
key={grp}
className={px-3 py-1.5 rounded border font-bold tracking-wider transition-all duration-300 ${ beatTick >= i ? 'border-[#39ff74] bg-[#39ff74]/15 text-[#8BFFAE] shadow-[0_0_12px_rgba(57,255,116,0.25)]' : 'border-[#0d4a21] text-[#0d4a21]' }}
>
{beatTick >= i ? grp : '••••'}

))}

Read this to your keymaster.
Enter continue

);
}
case 'checklist-start':
case 'tape-open': {
const isFinale = frame.visualType === 'tape-open';
const steps = [
{ num: 1, text: 'Give the box your call.', done: true },
{ num: 2, text: 'Show your card to your keymaster.', done: isFinale && beatTick >= 1 },
{ num: 3, text: 'Choose whose authority you take.', done: isFinale && beatTick >= 2 },
{ num: 4, text: 'Enter your channels.', done: false },
{ num: 5, text: 'Know when your nets meet.', done: false },
{ num: 6, text: 'Load your key tape.', done: isFinale && beatTick >= 3 },
{ num: 7, text: 'Send your first message.', done: false },
];
return (

{isFinale && (

Tape received: DRILL from NCS-A
[KEY SLOT FILLED]

)}
{steps.map((s) => (
<div
key={s.num}
className={flex items-center gap-2.5 px-2.5 py-1 rounded transition-colors ${ s.done ? 'text-[#39ff74] bg-[#39ff74]/10' : 'text-[#1fa84d]' }}
>
[{s.done ? 'x' : ' '}]

{s.num}. {s.text}


))}

{isFinale ? 'Ctrl+Enter open' : 'Enter open the next step  Up/Down steps  Esc back  ? guide'}


);
}
case 'card-send':
case 'card-receive': {
const outgoing = frame.visualType === 'card-send';
return (



STA-B
MEMBER
<div
className={px-2.5 py-1 rounded border text-[11px] font-bold transition-transform duration-700 ${ outgoing ? 'border-[#39ff74] bg-[#39ff74]/20 text-[#8BFFAE]' : 'border-[#1fa84d] bg-[#040a05] text-[#7de89d]' }}
style={{
transform: translateX(${ outgoing ? (beatTick - 2) * 18 : (2 - beatTick) * 18 }px),
}}
>
{outgoing ? 'SLIP: STA-B PUBKEY →' : '← SLIP: NCS-A CARD'}


NCS-A
NET CONTROL

{outgoing ? (


Send to: NCS-A
Only the public half travels over the air. Private key remains sealed.
) : (

NCS-A   K7QM 2XRD 9FTA HW3C

not checked


)}

);
}
case 'voice-read': {
const lines = [
{ code: 'K7QM', phonetic: '"Kilo seven Quebec Mike,"' },
{ code: '2XRD', phonetic: '"two X-ray Romeo Delta,"' },
{ code: '9FTA', phonetic: '"niner Foxtrot Tango Alfa,"' },
{ code: 'HW3C', phonetic: '"Hotel Whiskey three Charlie."' },
];
return (



NCS-A reading aloud over voice channel (1 group per breath):


{lines.map((l, idx) => {
const active = beatTick >= idx;
return (
<div
key={l.code}
className={flex items-center justify-between px-3 py-1.5 rounded border transition-all ${ active ? 'border-[#39ff74] bg-[#39ff74]/15 text-[#8BFFAE]' : 'border-[#0d4a21] text-[#1fa84d]' }}
>
{l.phonetic}
{active ? l.code : '----'}

);
})}


);
}
case 'card-check-ok':
case 'card-check-err': {
const isErr = frame.visualType === 'card-check-err';
const typedGroups = isErr
? ['K7QM', '2XRD', '9FTA', 'HW3E']
: ['K7QM', '2XRD', '9FTA', 'HW3C'];
return (


Station: NCS-A


Fingerprint read to you:

{typedGroups.map((grp, idx) => {
const bad = isErr && idx === 3;
return (
<span
key={idx}
className={px-2.5 py-1 rounded border font-bold ${ bad ? 'border-dashed border-[#8BFFAE] bg-[#8BFFAE]/20 text-[#8BFFAE] animate-pulse' : 'border-[#39ff74] bg-[#39ff74]/15 text-[#39ff74]' }}
>
{grp}

);
})}

{isErr ? (

Does not match the card this box holds. Nothing was changed.

) : (

Also accept them as your keymaster: N
[STATUS: CHECKED]

)}

);
}
case 'keymasters-wait':
case 'keymasters-refuse':
case 'keymasters-accept': {
const mode = frame.visualType;
return (


This station  STA-B   P4NE 8VJT 3GWB R6YC
{mode === 'keymasters-wait' && (

Undecided

> NCS-A   checked   waits for your answer


a accept   x refuse   c check a card   g read again


)}
{mode === 'keymasters-refuse' && (

Refused: NCS-A
No tape is taken from NCS-A. Signed plain traffic still flows both ways.
)}
{mode === 'keymasters-accept' && (

Fingerprint read to you: K7QM 2XRD 9FTA HW3C
How you checked it: v by voice

Accept NCS-A as your keymaster? [y] → ACCEPTED


)}

);
}
case 'in-person':
return (


NCS-A SCREEN
K7QM 2XRD 9FTA HW3C
Displayed locally at rally point


STA-C SCREEN
Answer: ACCEPT
Checked: IN PERSON
This is yours to decide.


);
case 'tape-issue':
return (


Net: DRILL
Days: 31
Members: STA-B STA-C
Send sealed tapes: Y



SEALED COPY → STA-B


SEALED COPY → STA-C



);
case 'outbox-y': {
const rows = [
'tape DRILL to STA-B   part 1 of 3',
'tape DRILL to STA-B   part 2 of 3',
'tape DRILL to STA-B   part 3 of 3',
'tape DRILL to STA-C   part 1 of 3',
];
return (

{rows.map((row, idx) => {
const sent = beatTick > idx;
return (
<div
key={row}
className={flex items-center justify-between px-2.5 py-1.5 rounded border ${ sent ? 'border-[#39ff74]/40 bg-[#39ff74]/15 text-[#39ff74]' : 'border-[#1fa84d]/40 text-[#8BFFAE]' }}
>
{row}
{sent ? '[KEYED ON AIR]' : 'waits for y'}

);
})}
y send this one   Esc back

);
}
case 'tape-parts': {
const p2 = beatTick >= 1;
const p1 = beatTick >= 2;
const p3 = beatTick >= 3;
return (

Tape from NCS-A: DRILL

parts
{[
{ num: 1, ready: p1 },
{ num: 2, ready: p2 },
{ num: 3, ready: p3 },
].map((part) => (
<span
key={part.num}
className={px-3 py-1.5 rounded border font-bold transition-all ${ part.ready ? 'border-[#39ff74] bg-[#39ff74] text-[#040a05]' : 'border-dashed border-[#1fa84d] text-[#1fa84d]' }}
>
[{part.ready ? part.num : ' '}]

))}

{p1 && p2 && p3 ? 'all in!' : 'receiving out of order...'}



);
}
}
};
