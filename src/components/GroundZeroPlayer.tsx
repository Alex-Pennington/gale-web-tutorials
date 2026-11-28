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
import { GROUND_ZERO_TRACKS, StoryboardFrame, TrackKey } from '../data/groundZeroStoryboard';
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
  const [track, setTrack] = useState<TrackKey>('member');

  const trackFrames = GROUND_ZERO_TRACKS[track].frames;
  const visibleFrames = includeBranches ? trackFrames : trackFrames.filter((f) => !f.isBranch);

  const switchTrack = (next: TrackKey) => {
    if (next === track) return;
    setTrack(next);
    setCurrentIndex(0);
  };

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
  }, [safeIndex, includeBranches, track]);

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
          {frame.isCrossover && (
            <button
              type="button"
              onClick={() => switchTrack(track === 'member' ? 'keymaster' : 'member')}
              className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] border border-[#8BFFAE] text-[#8BFFAE] rounded hover:bg-[#39ff74]/10"
              title="This beat is shown in full on the other track"
            >
              CROSSOVER → {track === 'member' ? 'KEYMASTER' : 'MEMBER'} TRACK
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Member / Keymaster track toggle */}
          <div className="inline-flex rounded border border-[#39ff74]/40 overflow-hidden text-xs" role="group" aria-label="Storyboard track">
            {(['member', 'keymaster'] as TrackKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => switchTrack(key)}
                aria-pressed={track === key}
                className={`px-2.5 py-1 transition-colors ${
                  track === key ? 'bg-[#39ff74] text-[#040a05] font-bold' : 'text-[#1fa84d] hover:text-[#39ff74]'
                }`}
              >
                {key === 'member' ? 'Member' : 'Keymaster'} ({GROUND_ZERO_TRACKS[key].station})
              </button>
            ))}
          </div>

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
            title="Show or hide the dashed branch frames"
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
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive Timeline Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1">
          {visibleFrames.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setCurrentIndex(idx);
              }}
              className={`px-2 py-1 text-[11px] rounded transition-colors ${
                idx === safeIndex
                  ? 'bg-[#39ff74] text-[#040a05] font-bold'
                  : item.isBranch
                    ? 'border border-dashed border-[#8BFFAE]/40 text-[#8BFFAE] hover:bg-[#39ff74]/10'
                    : 'bg-[#040a05] text-[#1fa84d] hover:text-[#39ff74]'
              }`}
              title={`${item.number}: ${item.title}`}
            >
              {item.number}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* Shared pieces for the terminal screens */
const Hint: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mt-4 pt-2 border-t border-[#39ff74]/15 text-[11px] text-[#1fa84d]">{children}</div>
);

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex items-baseline gap-2 text-sm">
    <span className="text-[#1fa84d]">{label}</span>
    <span className="font-bold text-[#8BFFAE]">{children}</span>
  </div>
);

/* Renders the bespoke animated terminal screen for each of the 16 storyboard beats */
const TerminalStageRenderer: React.FC<{ frame: StoryboardFrame; beatTick: number }> = ({
  frame,
  beatTick,
}) => {
  switch (frame.visualType) {
    case 'screen': {
      // The storyboard's own screen text, revealed a few lines per beat.
      const lines = frame.screen.split('\n');
      const shown = Math.ceil(((beatTick + 1) / 5) * lines.length);
      return (
        <div>
          <pre className="text-xs sm:text-sm leading-relaxed text-[#8BFFAE] whitespace-pre-wrap break-words">
            {lines.slice(0, shown).join('\n')}
            {shown < lines.length && <span className="animate-pulse">_</span>}
          </pre>
          {frame.helpLine && <Hint>{frame.helpLine}</Hint>}
        </div>
      );
    }
    case 'setup': {
      const typed = 'STA-B'.slice(0, Math.min(5, beatTick * 2 + 1));
      return (
        <div className="space-y-4">
          <div className="text-[11px] text-[#1fa84d]">
            {beatTick === 0 ? '[SEALED CAN: LID OFF]' : '[BOX POWERED · SCREEN WAKING]'}
          </div>
          <div className="flex items-baseline gap-2 text-sm">
            <span className="text-[#1fa84d]">Station call: </span>
            <span className="px-2 py-0.5 border border-[#39ff74]/50 rounded font-bold text-[#8BFFAE] min-w-[5rem]">
              {typed}
              <span className="animate-pulse">_</span>
            </span>
          </div>
          <div className="text-xs text-[#7de89d] space-y-1 leading-relaxed">
            <p>Your MARS call, as the net knows you (STA-B). Letters, digits and -.</p>
            <p>It can't be changed here once set, so check it before you send.</p>
          </div>
          <Hint>{beatTick >= 3 ? '> Set station call to STA-B? [y]' : 'Enter set the call'}</Hint>
        </div>
      );
    }
    case 'keygen': {
      const groups = ['P4NE', '8VJT', '3GWB', 'R6YC'];
      return (
        <div className="space-y-4">
          <Field label="Station: ">STA-B</Field>
          <div>
            <div className="text-[11px] uppercase text-[#1fa84d] mb-2">Fingerprint</div>
            <div className="flex flex-wrap gap-2">
              {groups.map((grp, i) => (
                <span
                  key={grp}
                  className={`px-3 py-1.5 rounded border font-bold tracking-wider transition-all duration-300 ${
                    beatTick >= i
                      ? 'border-[#39ff74] bg-[#39ff74]/15 text-[#8BFFAE] shadow-[0_0_12px_rgba(57,255,116,0.25)]'
                      : 'border-[#0d4a21] text-[#0d4a21]'
                  }`}
                >
                  {beatTick >= i ? grp : '••••'}
                </span>
              ))}
            </div>
          </div>
          <p className="text-xs text-[#7de89d]">Read this to your keymaster.</p>
          <Hint>Enter continue</Hint>
        </div>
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
        <div className="space-y-1 text-sm">
          {isFinale && (
            <div className="flex items-center justify-between mb-3 px-2.5 py-1.5 rounded border border-[#39ff74] bg-[#39ff74]/15 text-xs">
              <span className="text-[#8BFFAE]">Tape received: DRILL from NCS-A</span>
              <span className="font-bold text-[#39ff74]">[KEY SLOT FILLED]</span>
            </div>
          )}
          {steps.map((s) => (
            <div
              key={s.num}
              className={`flex items-center gap-2.5 px-2.5 py-1 rounded transition-colors ${
                s.done ? 'text-[#39ff74] bg-[#39ff74]/10' : 'text-[#1fa84d]'
              }`}
            >
              <span className="font-bold">[{s.done ? 'x' : ' '}]</span>
              <span>
                {s.num}. {s.text}
              </span>
            </div>
          ))}
          <Hint>
            {isFinale ? 'Ctrl+Enter open' : 'Enter open the next step  Up/Down steps  Esc back  ? guide'}
          </Hint>
        </div>
      );
    }
    case 'card-send':
    case 'card-receive': {
      const outgoing = frame.visualType === 'card-send';
      return (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="text-center">
              <div className="font-bold text-[#8BFFAE]">STA-B</div>
              <div className="text-[10px] text-[#1fa84d]">MEMBER</div>
            </div>
            <div
              className={`px-2.5 py-1 rounded border text-[11px] font-bold transition-transform duration-700 ${
                outgoing
                  ? 'border-[#39ff74] bg-[#39ff74]/20 text-[#8BFFAE]'
                  : 'border-[#1fa84d] bg-[#040a05] text-[#7de89d]'
              }`}
              style={{
                transform: `translateX(${outgoing ? (beatTick - 2) * 18 : (2 - beatTick) * 18}px)`,
              }}
            >
              {outgoing ? 'SLIP: STA-B PUBKEY →' : '← SLIP: NCS-A CARD'}
            </div>
            <div className="text-center">
              <div className="font-bold text-[#8BFFAE]">NCS-A</div>
              <div className="text-[10px] text-[#1fa84d]">NET CONTROL</div>
            </div>
          </div>
          {outgoing ? (
            <div className="space-y-2">
              <Field label="Send to:">NCS-A</Field>
              <p className="text-xs text-[#7de89d]">
                Only the public half travels over the air. Private key remains sealed.
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between px-3 py-2 rounded border border-[#39ff74]/30 text-sm">
              <span className="text-[#8BFFAE] whitespace-pre">NCS-A   K7QM 2XRD 9FTA HW3C</span>
              <span className="text-[11px] border border-dashed border-[#1fa84d] text-[#1fa84d] px-1.5 rounded">
                not checked
              </span>
            </div>
          )}
        </div>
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
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-[#7de89d]">
            <Volume2 className="w-4 h-4 text-[#39ff74] animate-pulse" />
            <span>NCS-A reading aloud over voice channel (1 group per breath):</span>
          </div>
          <div className="space-y-1.5">
            {lines.map((l, idx) => {
              const active = beatTick >= idx;
              return (
                <div
                  key={l.code}
                  className={`flex items-center justify-between px-3 py-1.5 rounded border transition-all ${
                    active ? 'border-[#39ff74] bg-[#39ff74]/15 text-[#8BFFAE]' : 'border-[#0d4a21] text-[#1fa84d]'
                  }`}
                >
                  <span className="text-xs italic">{l.phonetic}</span>
                  <span className="font-bold tracking-wider">{active ? l.code : '----'}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    case 'card-check-ok':
    case 'card-check-err': {
      const isErr = frame.visualType === 'card-check-err';
      const typedGroups = isErr ? ['K7QM', '2XRD', '9FTA', 'HW3E'] : ['K7QM', '2XRD', '9FTA', 'HW3C'];
      return (
        <div className="space-y-4">
          <Field label="Station:">NCS-A</Field>
          <div>
            <div className="text-[11px] uppercase text-[#1fa84d] mb-2">Fingerprint read to you:</div>
            <div className="flex flex-wrap gap-2">
              {typedGroups.map((grp, idx) => {
                const bad = isErr && idx === 3;
                return (
                  <span
                    key={idx}
                    className={`px-2.5 py-1 rounded border font-bold ${
                      bad
                        ? 'border-dashed border-[#8BFFAE] bg-[#8BFFAE]/20 text-[#8BFFAE] animate-pulse'
                        : 'border-[#39ff74] bg-[#39ff74]/15 text-[#39ff74]'
                    }`}
                  >
                    {grp}
                  </span>
                );
              })}
            </div>
          </div>
          {isErr ? (
            <div className="px-3 py-2 rounded border border-dashed border-[#8BFFAE] text-xs text-[#8BFFAE]">
              Does not match the card this box holds. Nothing was changed.
            </div>
          ) : (
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#7de89d]">Also accept them as your keymaster: N</span>
              <span className="font-bold text-[#39ff74]">[STATUS: CHECKED]</span>
            </div>
          )}
        </div>
      );
    }
    case 'keymasters-wait':
    case 'keymasters-refuse':
    case 'keymasters-accept': {
      const mode = frame.visualType;
      return (
        <div className="space-y-4 text-sm">
          <div className="text-xs text-[#1fa84d] whitespace-pre">This station  STA-B   P4NE 8VJT 3GWB R6YC</div>
          {mode === 'keymasters-wait' && (
            <div className="space-y-2">
              <div className="text-[11px] uppercase text-[#1fa84d]">Undecided</div>
              <div className="px-2.5 py-1.5 rounded bg-[#39ff74]/10 text-[#8BFFAE] whitespace-pre">
                {'> NCS-A   checked   waits for your answer'}
              </div>
              <Hint>a accept   x refuse   c check a card   g read again</Hint>
            </div>
          )}
          {mode === 'keymasters-refuse' && (
            <div className="space-y-2">
              <div className="font-bold text-[#8BFFAE]">Refused: NCS-A</div>
              <p className="text-xs text-[#7de89d]">
                No tape is taken from NCS-A. Signed plain traffic still flows both ways.
              </p>
            </div>
          )}
          {mode === 'keymasters-accept' && (
            <div className="space-y-1.5 text-xs">
              <div className="text-[#7de89d]">Fingerprint read to you: K7QM 2XRD 9FTA HW3C</div>
              <div className="text-[#7de89d]">How you checked it: v by voice</div>
              <div className="mt-2 font-bold text-[#39ff74]">Accept NCS-A as your keymaster? [y] → ACCEPTED</div>
            </div>
          )}
        </div>
      );
    }
    case 'in-person':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded border border-[#39ff74]/40 p-3 space-y-1">
            <div className="text-[10px] uppercase text-[#1fa84d]">NCS-A SCREEN</div>
            <div className="font-bold text-[#8BFFAE] tracking-wider">K7QM 2XRD 9FTA HW3C</div>
            <div className="text-[#1fa84d]">Displayed locally at rally point</div>
          </div>
          <div className="rounded border border-[#39ff74]/40 p-3 space-y-1">
            <div className="text-[10px] uppercase text-[#1fa84d]">STA-C SCREEN</div>
            <div className="text-[#39ff74] font-bold">Answer: ACCEPT</div>
            <div className="text-[#8BFFAE]">Checked: IN PERSON</div>
            <div className="text-[#7de89d]">This is yours to decide.</div>
          </div>
        </div>
      );
    case 'tape-issue':
      return (
        <div className="space-y-4">
          <div className="space-y-1">
            <Field label="Net:">DRILL</Field>
            <Field label="Days:">31</Field>
            <Field label="Members:">STA-B STA-C</Field>
            <Field label="Send sealed tapes:">Y</Field>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-bold">
            <span
              className={`px-2.5 py-1 rounded border ${
                beatTick >= 1 ? 'border-[#39ff74] bg-[#39ff74]/15 text-[#8BFFAE]' : 'border-[#0d4a21] text-[#1fa84d]'
              }`}
            >
              SEALED COPY → STA-B
            </span>
            <span
              className={`px-2.5 py-1 rounded border ${
                beatTick >= 2 ? 'border-[#39ff74] bg-[#39ff74]/15 text-[#8BFFAE]' : 'border-[#0d4a21] text-[#1fa84d]'
              }`}
            >
              SEALED COPY → STA-C
            </span>
          </div>
        </div>
      );
    case 'outbox-y': {
      const rows = [
        'tape DRILL to STA-B   part 1 of 3',
        'tape DRILL to STA-B   part 2 of 3',
        'tape DRILL to STA-B   part 3 of 3',
        'tape DRILL to STA-C   part 1 of 3',
      ];
      return (
        <div className="space-y-1.5 text-xs">
          {rows.map((row, idx) => {
            const sent = beatTick > idx;
            return (
              <div
                key={row}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded border ${
                  sent ? 'border-[#39ff74]/40 bg-[#39ff74]/15 text-[#39ff74]' : 'border-[#1fa84d]/40 text-[#8BFFAE]'
                }`}
              >
                <span className="whitespace-pre">{row}</span>
                <span className="font-bold">{sent ? '[KEYED ON AIR]' : 'waits for y'}</span>
              </div>
            );
          })}
          <Hint>y send this one   Esc back</Hint>
        </div>
      );
    }
    case 'tape-parts': {
      const p2 = beatTick >= 1;
      const p1 = beatTick >= 2;
      const p3 = beatTick >= 3;
      return (
        <div className="space-y-4">
          <Field label="Tape from NCS-A:">DRILL</Field>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-[#1fa84d]">parts</span>
            {[
              { num: 1, ready: p1 },
              { num: 2, ready: p2 },
              { num: 3, ready: p3 },
            ].map((part) => (
              <span
                key={part.num}
                className={`px-3 py-1.5 rounded border font-bold transition-all ${
                  part.ready
                    ? 'border-[#39ff74] bg-[#39ff74] text-[#040a05]'
                    : 'border-dashed border-[#1fa84d] text-[#1fa84d]'
                }`}
              >
                [{part.ready ? part.num : ' '}]
              </span>
            ))}
          </div>
          <div className="text-xs text-[#7de89d]">{p1 && p2 && p3 ? 'all in!' : 'receiving out of order...'}</div>
        </div>
      );
    }
    default:
      return null;
  }
};
