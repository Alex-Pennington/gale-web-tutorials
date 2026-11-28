import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Grid, X, ZoomIn, ZoomOut } from 'lucide-react';
import { MascotPose } from '../data/mascotData';
import { downloadSingleImage } from '../utils/canvasExport';
import { PhosphorMode } from '../utils/phosphorFilter';
import { PhosphorImage } from './PhosphorImage';

interface PoseLightboxModalProps {
  pose: MascotPose | null;
  poses: MascotPose[];
  phosphorMode: PhosphorMode;
  scanlines: boolean;
  onClose: () => void;
  onSelectPose: (pose: MascotPose) => void;
}

export function PoseLightboxModal({
  pose,
  poses,
  phosphorMode,
  scanlines,
  onClose,
  onSelectPose,
}: PoseLightboxModalProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [showGuides, setShowGuides] = useState<boolean>(true);
  const [localMode, setLocalMode] = useState<PhosphorMode>(phosphorMode);
  const [downloading, setDownloading] = useState<boolean>(false);

  useEffect(() => {
    setZoom(1);
    setLocalMode(phosphorMode);
  }, [pose?.id, phosphorMode]);

  useEffect(() => {
    if (!pose) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = poses.findIndex((p) => p.id === pose.id);
        onSelectPose(poses[(idx + 1) % poses.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = poses.findIndex((p) => p.id === pose.id);
        onSelectPose(poses[(idx - 1 + poses.length) % poses.length]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pose, poses, onClose, onSelectPose]);

  if (!pose) return null;

  const currentIndex = poses.findIndex((p) => p.id === pose.id);
  const prevPose = poses[(currentIndex - 1 + poses.length) % poses.length];
  const nextPose = poses[(currentIndex + 1) % poses.length];

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadSingleImage(
        pose.imageUrl,
        `mascot-crt-pose-${pose.index}-${pose.id}.png`,
        localMode,
        scanlines
      );
    } finally {
      setDownloading(false);
    }
  };

  const isPositive = localMode === 'positive';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-pose-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#071109] border border-[#39ff74]/30 rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Visual Inspection Stage */}
        <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[#39ff74]/20">
          <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#040a05] border-b border-[#39ff74]/20">
            <div className="flex items-center gap-2 text-xs font-mono text-[#7de89d] tabular-nums">
              <span>Pose {pose.index} of 0{poses.length}</span>
              <span aria-hidden="true">·</span>
              <span>{Math.round(zoom * 100)}%</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                disabled={zoom <= 1}
                className="p-2 rounded-lg border border-[#39ff74]/25 text-[#39ff74] hover:bg-[#39ff74]/10 disabled:opacity-40 transition-colors"
                aria-label="Zoom out"
                title="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                disabled={zoom >= 2}
                className="p-2 rounded-lg border border-[#39ff74]/25 text-[#39ff74] hover:bg-[#39ff74]/10 disabled:opacity-40 transition-colors"
                aria-label="Zoom in"
                title="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowGuides((g) => !g)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  showGuides
                    ? 'bg-[#39ff74] text-[#040a05] border-[#39ff74]'
                    : 'bg-[#08140a] text-[#39ff74] border-[#39ff74]/25 hover:bg-[#39ff74]/10'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                Guides
              </button>
            </div>
          </div>

          <div
            className={`relative aspect-square w-full overflow-hidden flex items-center justify-center p-6 ${
              isPositive ? 'bg-[#B8F5C5]' : 'bg-[#040A05]'
            }`}
          >
            {showGuides && (
              <div className="pointer-events-none absolute inset-0 z-10">
                <div className="absolute inset-x-0 top-1/2 h-px bg-[#39ff74]/25" />
                <div className="absolute inset-y-0 left-1/2 w-px bg-[#39ff74]/25" />
                <div className="absolute inset-8 border border-dashed border-[#39ff74]/30" />
              </div>
            )}

            <PhosphorImage
              src={pose.imageUrl}
              alt={pose.title}
              mode={localMode}
              scanlines={scanlines}
              style={{ transform: `scale(${zoom})` }}
              className="max-h-full max-w-full object-contain transition-transform duration-200 ease-out"
            />
          </div>

          {/* Phosphor mode selector */}
          <div className="flex items-center justify-between gap-4 px-5 py-3 bg-[#040a05] border-t border-[#39ff74]/20">
            <span className="text-xs font-medium text-[#7de89d] whitespace-nowrap">
              Phosphor Filter
            </span>
            <div className="flex items-center gap-1 p-1 bg-[#09180c] border border-[#39ff74]/20 rounded-lg">
              {([
                { id: 'vector', label: 'Vector' },
                { id: 'dither', label: '1-Bit Dither' },
                { id: 'positive', label: 'Green Paper' },
              ] as const).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setLocalMode(option.id)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    localMode === option.id
                      ? 'bg-[#39ff74] text-[#040a05]'
                      : 'text-[#7de89d] hover:text-[#39ff74]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Specification & Navigation Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 md:p-8 bg-[#071109]">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="text-xs font-mono text-[#1fa84d] font-medium">
                Pose {pose.index} · {pose.aspectLabel}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 -mr-2 -mt-2 rounded-lg text-[#7de89d] hover:text-[#39ff74] hover:bg-[#39ff74]/10 transition-colors"
                aria-label="Close pose inspector"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2
              id="lightbox-pose-title"
              className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[#39ff74] leading-tight phosphor-glow"
            >
              {pose.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#9bf5b6]">
              {pose.actionSummary}
            </p>

            <div className="mt-6 pt-6 border-t border-[#39ff74]/15 space-y-5">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#1fa84d]">
                  Educational Application
                </h3>
                <p className="mt-1.5 text-sm text-[#c8fad6] leading-relaxed">
                  {pose.educationalUse}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#1fa84d]">
                  Ink &amp; Phosphor Notes
                </h3>
                <p className="mt-1.5 text-sm text-[#c8fad6] leading-relaxed">
                  {pose.lineNotes}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#39ff74]/15 space-y-3">
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#39ff74] text-[#040a05] text-sm font-semibold hover:bg-[#6dff98] disabled:opacity-60 transition-colors"
            >
              <Download className="w-4 h-4" />
              {downloading ? 'Preparing PNG…' : `Download Pose ${pose.index} PNG`}
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onSelectPose(prevPose)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#040a05] border border-[#39ff74]/25 text-xs font-medium text-[#39ff74] hover:bg-[#39ff74]/10 transition-colors whitespace-nowrap"
              >
                <ChevronLeft className="w-4 h-4" />
                Pose {prevPose.index}
              </button>
              <button
                type="button"
                onClick={() => onSelectPose(nextPose)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#040a05] border border-[#39ff74]/25 text-xs font-medium text-[#39ff74] hover:bg-[#39ff74]/10 transition-colors whitespace-nowrap"
              >
                Pose {nextPose.index}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
