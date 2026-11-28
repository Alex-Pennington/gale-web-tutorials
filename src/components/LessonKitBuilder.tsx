import { useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { MASCOT_POSES, MascotPose } from '../data/mascotData';
import { exportLessonSlidePng } from '../utils/canvasExport';
import { PhosphorMode } from '../utils/phosphorFilter';
import { PhosphorImage } from './PhosphorImage';

interface LessonKitBuilderProps {
  phosphorMode: PhosphorMode;
  scanlines: boolean;
}

export function LessonKitBuilder({ phosphorMode, scanlines }: LessonKitBuilderProps) {
  const [selectedPoseId, setSelectedPoseId] = useState<string>(MASCOT_POSES[0].id);
  const [headings, setHeadings] = useState<Record<string, string>>(() =>
    Object.fromEntries(MASCOT_POSES.map((p) => [p.id, p.defaultSlideHeading]))
  );
  const [bodies, setBodies] = useState<Record<string, string>>(() =>
    Object.fromEntries(MASCOT_POSES.map((p) => [p.id, p.defaultSlideBody]))
  );
  const [slideMode, setSlideMode] = useState<PhosphorMode>(phosphorMode);
  const [exporting, setExporting] = useState<boolean>(false);

  const activePose: MascotPose =
    MASCOT_POSES.find((p) => p.id === selectedPoseId) || MASCOT_POSES[0];
  const currentHeading = headings[activePose.id] ?? activePose.defaultSlideHeading;
  const currentBody = bodies[activePose.id] ?? activePose.defaultSlideBody;
  const isPositive = slideMode === 'positive';

  const handleReset = () => {
    setHeadings((prev) => ({
      ...prev,
      [activePose.id]: activePose.defaultSlideHeading,
    }));
    setBodies((prev) => ({
      ...prev,
      [activePose.id]: activePose.defaultSlideBody,
    }));
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportLessonSlidePng({
        pose: activePose,
        heading: currentHeading,
        body: currentBody,
        mode: slideMode,
        scanlines,
      });
    } finally {
      setExporting(false);
    }
  };

  return (
    <section id="lesson-kit" className="py-16 md:py-20 border-t border-[#39ff74]/15">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono text-[#1fa84d] font-medium">
              Educational Usage Preview
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-[#39ff74] tracking-tight phosphor-glow">
              Interactive Lesson Slide Kit
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#8cefa8] max-w-2xl">
              Preview any of the four monochrome poses inside a terminal manual card, edit the lesson prompt, and export a 16:9 PNG slide.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#08140a] border border-[#39ff74]/25 rounded-lg self-start md:self-auto">
            {MASCOT_POSES.map((pose) => (
              <button
                key={pose.id}
                type="button"
                onClick={() => setSelectedPoseId(pose.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  selectedPoseId === pose.id
                    ? 'bg-[#39ff74] text-[#040a05] font-semibold'
                    : 'text-[#7de89d] hover:text-[#39ff74] hover:bg-[#39ff74]/10'
                }`}
              >
                Step {pose.index}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Live 16:9 Educational Slide Preview */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              className={`relative flex-1 rounded-xl border p-6 md:p-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center overflow-hidden transition-colors ${
                isPositive
                  ? 'bg-[#B8F5C5] text-[#031A09] border-[#031A09]/30'
                  : 'bg-[#040A05] text-[#39FF74] border-[#39ff74]/30'
              }`}
            >
              {scanlines && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 crt-scanlines opacity-55 z-10"
                />
              )}

              <div
                className={`relative z-0 sm:col-span-5 rounded-lg border p-3 flex items-center justify-center aspect-square ${
                  isPositive
                    ? 'bg-[#B8F5C5] border-[#031A09]/25'
                    : 'bg-[#040A05] border-[#39ff74]/25'
                }`}
              >
                <PhosphorImage
                  src={activePose.imageUrl}
                  alt={activePose.title}
                  mode={slideMode}
                  scanlines={false}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="relative z-0 sm:col-span-7 space-y-3">
                <div
                  className={`text-xs font-mono font-medium tabular-nums ${
                    isPositive ? 'text-[#14532D]' : 'text-[#1fa84d]'
                  }`}
                >
                  Educational Guide · Pose {activePose.index}
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-[1.75rem] font-bold leading-snug">
                  {currentHeading}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isPositive ? 'text-[#052E16]' : 'text-[#9bf5b6]'
                  }`}
                >
                  {currentBody}
                </p>
              </div>
            </div>
          </div>

          {/* Controls & Copy Editor */}
          <div className="lg:col-span-5 bg-[#08140a] border border-[#39ff74]/25 rounded-xl p-6 md:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-medium text-[#7de89d] mb-2">
                  Slide Phosphor Mode
                </label>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#040a05] border border-[#39ff74]/20 rounded-lg">
                  {([
                    { id: 'vector', label: 'Vector CRT' },
                    { id: 'dither', label: '1-Bit Dither' },
                    { id: 'positive', label: 'Green Paper' },
                  ] as const).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSlideMode(option.id)}
                      className={`py-2 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        slideMode === option.id
                          ? 'bg-[#39ff74] text-[#040a05] font-semibold'
                          : 'text-[#7de89d] hover:text-[#39ff74]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="slide-heading-input"
                  className="block text-xs font-medium text-[#7de89d] mb-1.5"
                >
                  Instructional Heading
                </label>
                <input
                  id="slide-heading-input"
                  type="text"
                  value={currentHeading}
                  onChange={(e) =>
                    setHeadings((prev) => ({
                      ...prev,
                      [activePose.id]: e.target.value,
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm text-[#39ff74] bg-[#040a05] border border-[#39ff74]/25 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#39ff74]"
                />
              </div>

              <div>
                <label
                  htmlFor="slide-body-input"
                  className="block text-xs font-medium text-[#7de89d] mb-1.5"
                >
                  Step Explanation
                </label>
                <textarea
                  id="slide-body-input"
                  rows={3}
                  value={currentBody}
                  onChange={(e) =>
                    setBodies((prev) => ({
                      ...prev,
                      [activePose.id]: e.target.value,
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm text-[#9bf5b6] bg-[#040a05] border border-[#39ff74]/25 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#39ff74] resize-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleExport}
                disabled={exporting}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#39ff74] text-[#040a05] text-sm font-semibold hover:bg-[#6dff98] disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                {exporting ? 'Exporting…' : 'Export Slide PNG'}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#040a05] border border-[#39ff74]/25 text-xs font-medium text-[#7de89d] hover:text-[#39ff74] hover:border-[#39ff74]/50 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
