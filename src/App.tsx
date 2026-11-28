import { useState } from 'react';
import { Check, Copy, Download, Eye, Grid, Monitor, Printer } from 'lucide-react';
import {
  COLOR_SWATCHES,
  DESIGN_SPECS,
  FULL_SHEET_URL,
  MASCOT_POSES,
  MascotPose,
} from './data/mascotData';
import {
  downloadSingleImage,
  exportCompositeSheetPng,
} from './utils/canvasExport';
import { PhosphorMode } from './utils/phosphorFilter';
import { PhosphorImage } from './components/PhosphorImage';
import { PoseLightboxModal } from './components/PoseLightboxModal';
import { LessonKitBuilder } from './components/LessonKitBuilder';
import { GroundZeroPlayer } from './components/GroundZeroPlayer';

type SheetMode = 'composite' | 'original';

export default function App() {
  const [sheetMode, setSheetMode] = useState<SheetMode>('composite');
  const [phosphorMode, setPhosphorMode] = useState<PhosphorMode>('vector');
  const [scanlines, setScanlines] = useState<boolean>(true);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [includeLabels, setIncludeLabels] = useState<boolean>(true);
  const [activePose, setActivePose] = useState<MascotPose | null>(null);
  const [exportingSheet, setExportingSheet] = useState<boolean>(false);
  const [downloadingPoseId, setDownloadingPoseId] = useState<string | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const isPositive = phosphorMode === 'positive';

  const handleDownloadSheet = async () => {
    setExportingSheet(true);
    try {
      if (sheetMode === 'original') {
        await downloadSingleImage(
          FULL_SHEET_URL,
          'mascot-crt-design-sheet-original.png',
          phosphorMode,
          scanlines
        );
      } else {
        await exportCompositeSheetPng(MASCOT_POSES, includeLabels, phosphorMode, scanlines);
      }
    } finally {
      setExportingSheet(false);
    }
  };

  const handleDownloadPose = async (pose: MascotPose) => {
    setDownloadingPoseId(pose.id);
    try {
      await downloadSingleImage(
        pose.imageUrl,
        `mascot-crt-pose-${pose.index}-${pose.id}.png`,
        phosphorMode,
        scanlines
      );
    } finally {
      setDownloadingPoseId(null);
    }
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((curr) => (curr === hex ? null : curr));
      }, 1600);
    } catch {
      // Fallback ignored in restricted clipboard environments
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#040a05] text-[#39ff74]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#040a05]/95 backdrop-blur-sm border-b border-[#39ff74]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#model-sheet"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#39ff74] phosphor-glow whitespace-nowrap shrink-0"
          >
            Mascot Model Sheet
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#7de89d]"
          >
            <a
              href="#model-sheet"
              className="hover:text-[#39ff74] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Model Sheet
            </a>
            <a
              href="#pose-study"
              className="hover:text-[#39ff74] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Pose Study
            </a>
            <a
              href="#color-ink"
              className="hover:text-[#39ff74] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Phosphor Specs
            </a>
            <a
              href="#lesson-kit"
              className="hover:text-[#39ff74] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Lesson Kit
            </a>
            <a
              href="#ground-zero"
              className="hover:text-[#39ff74] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ground Zero Drill
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadSheet}
              disabled={exportingSheet}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#39ff74] text-[#040a05] text-xs font-semibold hover:bg-[#6dff98] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              {exportingSheet ? 'Exporting…' : 'Download Sheet'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero & Master 4-Pose CRT Model Sheet Board */}
        <section id="model-sheet" className="pt-10 pb-16 md:pt-14 md:pb-20">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-xs font-mono text-[#1fa84d] font-medium">
                  1950s Educational Mascot · Green Monochrome Terminal Edition · 4 Poses
                </p>
                <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#39ff74] tracking-tight leading-[1.12] [text-wrap:balance] phosphor-glow">
                  Retro Green CRT Technician Mascot Design Sheet
                </h1>
                <p className="mt-3 text-sm md:text-base text-[#8cefa8] leading-relaxed max-w-2xl">
                  Four instructional poses rendered in P1 monochrome green phosphor—converting bold black ink outlines into luminous terminal linework.
                </p>
              </div>

              {/* CRT Display Toolbar */}
              <div className="flex flex-wrap items-center gap-2.5 no-print">
                <div className="flex items-center gap-1 p-1 bg-[#08140a] border border-[#39ff74]/25 rounded-lg">
                  {([
                    { id: 'vector', label: 'Vector CRT' },
                    { id: 'dither', label: '1-Bit Dither' },
                    { id: 'positive', label: 'Green Paper' },
                  ] as const).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPhosphorMode(option.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        phosphorMode === option.id
                          ? 'bg-[#39ff74] text-[#040a05] font-semibold'
                          : 'text-[#7de89d] hover:text-[#39ff74]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#08140a] border border-[#39ff74]/25 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setSheetMode('composite')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      sheetMode === 'composite'
                        ? 'bg-[#39ff74] text-[#040a05] font-semibold'
                        : 'text-[#7de89d] hover:text-[#39ff74]'
                    }`}
                  >
                    4-Panel
                  </button>
                  <button
                    type="button"
                    onClick={() => setSheetMode('original')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      sheetMode === 'original'
                        ? 'bg-[#39ff74] text-[#040a05] font-semibold'
                        : 'text-[#7de89d] hover:text-[#39ff74]'
                    }`}
                  >
                    Single Frame
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setScanlines((s) => !s)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    scanlines
                      ? 'bg-[#39ff74]/15 text-[#39ff74] border-[#39ff74]/60'
                      : 'bg-[#08140a] text-[#7de89d] border-[#39ff74]/20 hover:text-[#39ff74]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  Scanlines
                </button>

                <button
                  type="button"
                  onClick={() => setShowGrid((g) => !g)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    showGrid
                      ? 'bg-[#39ff74]/15 text-[#39ff74] border-[#39ff74]/60'
                      : 'bg-[#08140a] text-[#7de89d] border-[#39ff74]/20 hover:text-[#39ff74]'
                  }`}
                >
                  <Grid className="w-3.5 h-3.5" />
                  Grid
                </button>

                {sheetMode === 'composite' && (
                  <button
                    type="button"
                    onClick={() => setIncludeLabels((l) => !l)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      includeLabels
                        ? 'bg-[#08140a] text-[#39ff74] border-[#39ff74]/40'
                        : 'bg-[#08140a] text-[#7de89d]/70 border-[#39ff74]/15 hover:text-[#39ff74]'
                    }`}
                  >
                    {includeLabels ? 'Labels: On' : 'Labels: Off'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#08140a] text-[#7de89d] border border-[#39ff74]/25 hover:text-[#39ff74] transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
              </div>
            </div>

            {/* CRT Phosphor Master Model Sheet Plate */}
            <div
              className={`mt-8 border rounded-xl overflow-hidden shadow-lg transition-colors ${
                isPositive
                  ? 'bg-[#B8F5C5] border-[#031A09]/35 text-[#031A09]'
                  : 'bg-[#040a05] border-[#39ff74]/30 text-[#39ff74]'
              }`}
            >
              {includeLabels && sheetMode === 'composite' && (
                <div
                  className={`px-6 md:px-8 py-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    isPositive ? 'border-[#031A09]/20' : 'border-[#39ff74]/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-[family-name:var(--font-display)] text-base font-bold">
                      Master Turnaround &amp; Action Sheet
                    </span>
                    <span
                      className={`text-xs font-mono hidden sm:inline ${
                        isPositive ? 'text-[#14532D]' : 'text-[#1fa84d]'
                      }`}
                    >
                      · P1 Green Phosphor · Monochrome Raster
                    </span>
                  </div>
                  <span
                    className={`text-xs font-mono tabular-nums ${
                      isPositive ? 'text-[#14532D]' : 'text-[#1fa84d]'
                    }`}
                  >
                    4 Poses · CRT Terminal Frame
                  </span>
                </div>
              )}

              <div className="relative p-6 md:p-10">
                {showGrid && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 crt-grid z-10"
                  />
                )}
                {scanlines && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 crt-scanlines opacity-55 z-10"
                  />
                )}

                {sheetMode === 'composite' ? (
                  <div className="relative z-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {MASCOT_POSES.map((pose) => (
                      <button
                        key={pose.id}
                        type="button"
                        onClick={() => setActivePose(pose)}
                        className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff74] rounded-lg"
                      >
                        <div className="aspect-square w-full flex items-center justify-center p-2 transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                          <PhosphorImage
                            src={pose.imageUrl}
                            alt={pose.title}
                            mode={phosphorMode}
                            scanlines={false}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        {includeLabels && (
                          <div
                            className={`mt-3 pt-3 border-t flex items-baseline justify-between gap-3 px-1 ${
                              isPositive ? 'border-[#031A09]/20' : 'border-[#39ff74]/20'
                            }`}
                          >
                            <div>
                              <div
                                className={`text-xs font-mono font-medium tabular-nums ${
                                  isPositive ? 'text-[#14532D]' : 'text-[#1fa84d]'
                                }`}
                              >
                                Pose {pose.index}
                              </div>
                              <div className="mt-0.5 text-sm font-semibold">
                                {pose.shortTitle}
                              </div>
                            </div>
                            <span
                              className={`text-xs font-medium transition-colors whitespace-nowrap ${
                                isPositive
                                  ? 'text-[#14532D] group-hover:text-[#031A09]'
                                  : 'text-[#7de89d] group-hover:text-[#39ff74]'
                              }`}
                            >
                              Inspect
                            </span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="relative z-0 flex items-center justify-center">
                    <PhosphorImage
                      src={FULL_SHEET_URL}
                      alt="Full 4-pose character design sheet in green monochrome terminal style"
                      mode={phosphorMode}
                      scanlines={false}
                      className="w-full max-h-[580px] object-contain"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Individual Pose Breakdown Cards */}
        <section id="pose-study" className="py-16 md:py-20 border-t border-[#39ff74]/15">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-[#1fa84d] font-medium">
                Individual Specimen Plates
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-[#39ff74] tracking-tight phosphor-glow">
                Pose-by-Pose Breakdown
              </h2>
              <p className="mt-2 text-sm md:text-base text-[#8cefa8]">
                Inspect each isolated pose at high zoom, switch between Vector CRT, 1-Bit Dither, and Green Paper, or export individual PNG plates.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MASCOT_POSES.map((pose) => (
                <article
                  key={pose.id}
                  className="bg-[#08140a] border border-[#39ff74]/25 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActivePose(pose)}
                      className={`relative w-full aspect-square p-5 border-b border-[#39ff74]/20 flex items-center justify-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#39ff74] overflow-hidden ${
                        isPositive ? 'bg-[#B8F5C5]' : 'bg-[#040a05]'
                      }`}
                      aria-label={`Inspect ${pose.title}`}
                    >
                      {scanlines && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 crt-scanlines opacity-45 z-10"
                        />
                      )}
                      <PhosphorImage
                        src={pose.imageUrl}
                        alt={pose.title}
                        mode={phosphorMode}
                        scanlines={false}
                        className="relative z-0 w-full h-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="p-5">
                      <div className="text-xs font-mono text-[#1fa84d] tabular-nums">
                        Pose {pose.index} · {pose.aspectLabel}
                      </div>
                      <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-[#39ff74] leading-snug">
                        {pose.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#9bf5b6] leading-relaxed">
                        {pose.actionSummary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActivePose(pose)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#040a05] border border-[#39ff74]/25 text-xs font-semibold text-[#39ff74] hover:bg-[#39ff74]/10 transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Inspect
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadPose(pose)}
                      disabled={downloadingPoseId === pose.id}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#39ff74] text-xs font-semibold text-[#040a05] hover:bg-[#6dff98] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
                      aria-label={`Download Pose ${pose.index} PNG`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      PNG
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Phosphor Palette & CRT Specifications */}
        <section id="color-ink" className="py-16 md:py-20 border-t border-[#39ff74]/15">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs font-mono text-[#1fa84d] font-medium">
                  Monochrome P1 Phosphor Scale
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#39ff74] tracking-tight phosphor-glow">
                  Phosphor &amp; Ink Specifications
                </h2>
                <p className="mt-2 text-sm md:text-base text-[#8cefa8] max-w-xl">
                  Six calibrated green phosphor luminance steps preserve figure-ground separation and line clarity on cathode-ray displays. Click any swatch to copy its hex value.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {COLOR_SWATCHES.map((swatch) => {
                    const isCopied = copiedHex === swatch.hex;
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => handleCopyHex(swatch.hex)}
                        className="text-left bg-[#08140a] border border-[#39ff74]/25 rounded-xl p-4 hover:border-[#39ff74]/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39ff74]"
                      >
                        <div
                          className="w-full h-16 rounded-lg border border-[#39ff74]/25"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div className="mt-3 flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-semibold text-[#39ff74]">
                              {swatch.name}
                            </div>
                            <div className="text-xs text-[#7de89d] mt-0.5">
                              {swatch.role}
                            </div>
                          </div>
                          <span className="text-[#7de89d] mt-0.5 shrink-0">
                            {isCopied ? (
                              <Check className="w-4 h-4 text-[#39ff74]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-[#39ff74]/15 flex items-center justify-between text-xs font-mono tabular-nums">
                          <span className="text-[#39ff74] font-medium">
                            {isCopied ? 'Copied' : swatch.hex}
                          </span>
                          <span className="text-[#1fa84d]">
                            rgb({swatch.rgb})
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#08140a] border border-[#39ff74]/25 rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#39ff74]">
                  Terminal Rendering Standards
                </h3>
                <p className="mt-1.5 text-sm text-[#8cefa8]">
                  Consistent phosphor luminance and linework mapping across all four educational poses.
                </p>

                <dl className="mt-6 divide-y divide-[#39ff74]/15">
                  {DESIGN_SPECS.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-xs font-mono text-[#1fa84d] shrink-0">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#39ff74] text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Educational Lesson Slide Builder */}
        <LessonKitBuilder phosphorMode={phosphorMode} scanlines={scanlines} />
      
        {/* Ground Zero Key Exchange Interactive Guide Card Player */}
        <section id="ground-zero" className="py-14 border-t border-[#39ff74]/20">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="mb-6">
              <p className="text-xs font-mono text-[#1fa84d] font-medium">
                Guide Card Viewer · Three Empty Boxes Drill · 16 Frames
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#39ff74] tracking-tight phosphor-glow">
                Ground Zero Key Exchange
              </h2>
            </div>
            <GroundZeroPlayer phosphorMode={phosphorMode} scanlines={scanlines} />
          </div>
        </section>

      </main>

      <footer className="border-t border-[#39ff74]/15 bg-[#040a05] py-8">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7de89d]">
          <span>1950s Technician Mascot · Green Monochrome CRT Character Sheet</span>
          <a
            href="#model-sheet"
            className="font-medium text-[#39ff74] hover:underline underline-offset-4 transition-colors"
          >
            Back to Top
          </a>
        </div>
      </footer>

      <PoseLightboxModal
        pose={activePose}
        poses={MASCOT_POSES}
        phosphorMode={phosphorMode}
        scanlines={scanlines}
        onClose={() => setActivePose(null)}
        onSelectPose={(pose) => setActivePose(pose)}
      />
    </div>
  );
}
