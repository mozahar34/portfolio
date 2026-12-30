import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Box,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Pause,
  Play,
  Tag,
  X,
} from 'lucide-react';
import {
  VIDEO_ANNOTATION_SAMPLE,
  UI_COPY,
  type Locale,
  type VideoTrackCategory,
} from '../data/portfolioData';

interface VideoAnnotationShowcaseSectionProps {
  lang: Locale;
}

const TRACK_COLORS: Record<
  VideoTrackCategory,
  { stroke: string; fill: string; chipBg: string; bar: string }
> = {
  vehicle: {
    stroke: '#2563eb',
    fill: 'rgba(37, 99, 235, 0.16)',
    chipBg: '#1d4ed8',
    bar: 'bg-[#1d4ed8] dark:bg-blue-500',
  },
  pedestrian: {
    stroke: '#059669',
    fill: 'rgba(5, 150, 105, 0.16)',
    chipBg: '#047857',
    bar: 'bg-emerald-600 dark:bg-emerald-500',
  },
  cyclist: {
    stroke: '#0284c7',
    fill: 'rgba(2, 132, 199, 0.16)',
    chipBg: '#0369a1',
    bar: 'bg-sky-600 dark:bg-sky-500',
  },
  signal: {
    stroke: '#7c3aed',
    fill: 'rgba(124, 58, 237, 0.18)',
    chipBg: '#6d28d9',
    bar: 'bg-violet-600 dark:bg-violet-500',
  },
};

export function VideoAnnotationShowcaseSection({
  lang,
}: VideoAnnotationShowcaseSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const sample = VIDEO_ANNOTATION_SAMPLE;

  const [frameIdx, setFrameIdx] = useState(0);
  const [selectedTrackId, setSelectedTrackId] = useState('P-01');
  const [isPlaying, setIsPlaying] = useState(false);
  const [showBoxes, setShowBoxes] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [highlightFlagged, setHighlightFlagged] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % sample.keyframes.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, sample.keyframes.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const frame = sample.keyframes[frameIdx];
  const activeTrack =
    frame.tracks.find((t) => t.trackId === selectedTrackId) ?? frame.tracks[0];
  const playheadPct = (frame.seconds / sample.durationSec) * 100;

  const trackLanes = ['V-01', 'P-01', 'C-01', 'TL-01'];

  const renderFrameCanvas = (compact?: boolean) => (
    <div className="relative aspect-[1376/768] w-full overflow-hidden bg-slate-950 select-none">
      <img
        src={frame.imageSrc}
        alt={frame.imageAlt}
        draggable={false}
        className="h-full w-full object-cover"
      />
      {showBoxes && (
        <svg
          viewBox={`0 0 ${sample.width} ${sample.height}`}
          className="absolute inset-0 h-full w-full"
          role="group"
          aria-label={isBn ? frame.labelBn : frame.label}
        >
          {frame.tracks.map((track) => {
            const palette = TRACK_COLORS[track.category];
            const isSelected = track.trackId === activeTrack.trackId;
            const isFlagged = track.qaStatus === 'flagged';
            const useFlag = highlightFlagged && isFlagged;
            const stroke = useFlag ? '#d97706' : palette.stroke;
            const fill = useFlag ? 'rgba(217,119,6,0.22)' : palette.fill;
            const badgeBg = useFlag ? '#b45309' : palette.chipBg;
            const labelText = useFlag
              ? `⚑ ${track.trackId} · ${track.label}`
              : `${track.trackId} · ${track.label}`;
            const badgeW = Math.min(
              sample.width - 8,
              Math.max(106, Math.ceil(labelText.length * 8.6 + 20))
            );
            const badgeH = 26;
            let badgeX = track.x;
            let badgeY = track.y < 34 ? track.y + 4 : track.y - badgeH - 2;
            if (track.badgeAnchor === 'right') {
              badgeX = track.x + track.w + 8;
              badgeY = Math.max(4, track.y + 4);
            } else if (track.badgeAnchor === 'bottom') {
              badgeX = track.x;
              badgeY = Math.min(sample.height - badgeH - 4, track.y + track.h + 4);
            }
            badgeX = Math.max(4, Math.min(badgeX, sample.width - badgeW - 4));
            const cornerLen = Math.min(18, Math.min(track.w, track.h) * 0.28);

            return (
              <g
                key={track.trackId}
                role="button"
                tabIndex={compact ? -1 : 0}
                aria-label={`${track.label} (${track.trackId})${isFlagged ? ' — QA flagged' : ''}`}
                onClick={() => setSelectedTrackId(track.trackId)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedTrackId(track.trackId);
                  }
                }}
                className="cursor-pointer outline-none"
                style={{
                  opacity:
                    !isSelected && !(highlightFlagged && isFlagged) ? 0.68 : 1,
                  transition: 'opacity 150ms ease',
                }}
              >
                <rect
                  x={track.x}
                  y={track.y}
                  width={track.w}
                  height={track.h}
                  fill={isSelected ? fill : 'transparent'}
                  stroke={stroke}
                  strokeWidth={isSelected ? 4.5 : useFlag ? 3.5 : 2.8}
                  strokeDasharray={useFlag ? '9 5' : undefined}
                />
                <path
                  d={`M ${track.x} ${track.y + cornerLen} V ${track.y} H ${track.x + cornerLen}
                      M ${track.x + track.w - cornerLen} ${track.y} H ${track.x + track.w} V ${track.y + cornerLen}
                      M ${track.x} ${track.y + track.h - cornerLen} V ${track.y + track.h} H ${track.x + cornerLen}
                      M ${track.x + track.w - cornerLen} ${track.y + track.h} H ${track.x + track.w} V ${track.y + track.h - cornerLen}`}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 2.6 : 1.5}
                  opacity={isSelected ? 0.95 : 0.72}
                />
                {showLabels && (
                  <g>
                    <rect
                      x={badgeX}
                      y={badgeY}
                      width={badgeW}
                      height={badgeH}
                      rx={3}
                      fill={badgeBg}
                    />
                    <text
                      x={badgeX + 9}
                      y={badgeY + 17.5}
                      fill="#ffffff"
                      fontSize="13.5"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, ui-monospace, monospace"
                    >
                      {labelText}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      )}
      <div className="pointer-events-none absolute right-3 bottom-3 rounded bg-slate-950/80 px-2.5 py-1 font-mono text-[11.5px] font-semibold text-white tabular-nums">
        {frame.timecode} · F{String(frame.frameNumber).padStart(3, '0')}/
        {sample.totalFrames}
      </div>
    </div>
  );

  return (
    <section
      id="video-annotation"
      className="border-b border-slate-200 bg-white py-20 transition-colors dark:border-slate-800 dark:bg-[#07111f] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.vidKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.vidTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.vidLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.vidKicker}
            className="no-print-portfolio inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-slate-200 bg-[#f6f8fb] p-1 dark:border-slate-700 dark:bg-[#0c1a2e]"
          >
            {sample.keyframes.map((kf, idx) => {
              const selected = idx === frameIdx;
              return (
                <button
                  key={kf.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setIsPlaying(false);
                    setFrameIdx(idx);
                  }}
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selected
                      ? 'bg-[#0b1f3a] text-white dark:bg-blue-600'
                      : 'text-slate-600 hover:text-[#0b1f3a] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {isBn ? kf.labelBn : kf.label}
                </button>
              );
            })}
          </div>
        </div>

        <article className="print-block overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0c1a2e]">
          {/* Header Bar */}
          <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 bg-[#fafbfd] px-6 py-5 dark:border-slate-800 dark:bg-[#0f223d] sm:px-8 lg:flex-row lg:flex-nowrap lg:items-center">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-[#1d4ed8] dark:border-slate-700 dark:bg-[#07111f] dark:text-blue-400">
                <Film className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[18px] font-bold leading-snug text-[#0b1f3a] dark:text-slate-100">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
                <p className="mt-0.5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {isBn ? sample.contextBn : sample.context}
                </p>
              </div>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded border border-slate-200 bg-white px-3 py-1.5 font-mono text-[12px] font-semibold text-slate-600 tabular-nums dark:border-slate-700 dark:bg-[#07111f] dark:text-slate-300">
              {isBn ? sample.metaBadgeBn : sample.metaBadge}
            </span>
          </div>

          {/* Player Controls */}
          <div className="no-print-portfolio flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-800 dark:bg-[#07111f] sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded bg-[#0b1f3a] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1d4ed8] dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{isPlaying ? copy.vidPause : copy.vidPlay}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setFrameIdx(
                    (prev) => (prev - 1 + sample.keyframes.length) % sample.keyframes.length
                  );
                }}
                aria-label={copy.vidPrev}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0b1f3a] dark:border-slate-700 dark:bg-[#0c1a2e] dark:text-slate-200"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.vidPrev}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setFrameIdx((prev) => (prev + 1) % sample.keyframes.length);
                }}
                aria-label={copy.vidNext}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0b1f3a] dark:border-slate-700 dark:bg-[#0c1a2e] dark:text-slate-200"
              >
                <span>{copy.vidNext}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowBoxes((v) => !v)}
                aria-pressed={showBoxes}
                className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  showBoxes
                    ? 'border-[#1d4ed8] bg-blue-50 text-[#1d4ed8] dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.vidBoxes}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                aria-pressed={showLabels}
                className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  showLabels
                    ? 'border-[#1d4ed8] bg-blue-50 text-[#1d4ed8] dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.vidLabels}</span>
              </button>
              <button
                type="button"
                onClick={() => setHighlightFlagged((v) => !v)}
                aria-pressed={highlightFlagged}
                className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  highlightFlagged
                    ? 'border-amber-600 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950/50 dark:text-amber-300'
                    : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.vidFlags}</span>
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#0b1f3a] dark:border-slate-700 dark:text-slate-200"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.vidFullscreen}</span>
              </button>
            </div>
          </div>

          {/* Main Stage + Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_0.95fr]">
            <div className="border-b border-slate-200 bg-slate-950 lg:border-r lg:border-b-0 dark:border-slate-800">
              {renderFrameCanvas()}
              <p className="border-t border-slate-800 bg-[#0b1f3a] px-4 py-2.5 text-[13px] leading-relaxed text-slate-200">
                <strong className="mr-2 font-mono text-xs text-blue-300">
                  {isBn ? frame.labelBn : frame.label}
                </strong>
                {isBn ? frame.summaryBn : frame.summary}
              </p>
            </div>

            {/* Track Inspector */}
            <aside className="flex flex-col justify-between bg-[#fafbfd] p-5 dark:bg-[#0c1a2e] sm:p-6">
              <div>
                <p className="mb-3 text-[12px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
                  {copy.vidInspectorTitle}
                </p>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {frame.tracks.map((track) => {
                    const active = track.trackId === activeTrack.trackId;
                    const flagged = track.qaStatus === 'flagged';
                    return (
                      <button
                        key={track.trackId}
                        type="button"
                        onClick={() => setSelectedTrackId(track.trackId)}
                        className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[11.5px] font-semibold transition-colors ${
                          active
                            ? flagged
                              ? 'border-amber-600 bg-amber-600 text-white'
                              : 'border-[#0b1f3a] bg-[#0b1f3a] text-white dark:border-blue-500 dark:bg-blue-600'
                            : flagged
                              ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-300'
                              : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-[#07111f] dark:text-slate-200'
                        }`}
                      >
                        {flagged ? '⚑ ' : ''}
                        {track.trackId}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-md border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-[#07111f]">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[12px] font-bold text-[#1d4ed8] dark:text-blue-400">
                        {activeTrack.trackId}
                      </span>
                      <h4 className="font-display text-[17px] font-bold text-[#0b1f3a] dark:text-slate-100">
                        {isBn ? activeTrack.labelBn : activeTrack.label}
                      </h4>
                    </div>
                    {activeTrack.qaStatus === 'flagged' ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        QA Flag
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Verified
                      </span>
                    )}
                  </div>

                  <dl className="mt-3 divide-y divide-slate-100 text-[13px] dark:divide-slate-800">
                    {activeTrack.attributes.map((attr) => (
                      <div
                        key={attr.key}
                        className="flex items-baseline justify-between gap-3 py-2"
                      >
                        <dt className="text-slate-500 dark:text-slate-400">
                          {isBn ? attr.keyBn : attr.key}
                        </dt>
                        <dd className="text-right font-medium text-[#0b1f3a] dark:text-slate-100">
                          {isBn ? attr.valueBn : attr.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div
                    className={`mt-3 rounded border p-3 text-[12.5px] leading-relaxed ${
                      activeTrack.qaStatus === 'flagged'
                        ? 'border-amber-300 bg-amber-50/70 text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/30 dark:text-amber-200'
                        : 'border-slate-200 bg-[#f8fafc] text-slate-600 dark:border-slate-700/80 dark:bg-[#0c1a2e] dark:text-slate-300'
                    }`}
                  >
                    {isBn ? activeTrack.qaNoteBn : activeTrack.qaNote}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[11.5px] text-slate-500 tabular-nums dark:text-slate-400">
                <span>
                  BBox: [{activeTrack.x}, {activeTrack.y}, {activeTrack.w}×
                  {activeTrack.h}]
                </span>
                <span>{sample.fps} fps</span>
              </div>
            </aside>
          </div>

          {/* Multi-Lane Temporal Timeline */}
          <div className="border-t border-slate-200 bg-white px-5 py-5 dark:border-slate-800 dark:bg-[#07111f] sm:px-8">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-[12.5px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
                {copy.vidTimelineTitle}
              </h4>
              <span className="text-[12.5px] text-slate-500 dark:text-slate-400">
                {copy.vidTimelineHint}
              </span>
            </div>

            <div className="space-y-2.5">
              {trackLanes.map((tid) => {
                const segs = sample.segments.filter((s) => s.trackId === tid);
                const first = segs[0];
                return (
                  <div
                    key={tid}
                    className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[140px_1fr]"
                  >
                    <span className="truncate font-mono text-[12px] font-semibold text-slate-700 dark:text-slate-200">
                      {isBn ? first.trackNameBn : first.trackName}
                    </span>
                    <div className="relative h-8 w-full overflow-hidden rounded border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-[#0c1a2e]">
                      {segs.map((seg) => {
                        const left = (seg.startSec / sample.durationSec) * 100;
                        const width =
                          ((seg.endSec - seg.startSec) / sample.durationSec) * 100;
                        const palette = TRACK_COLORS[seg.category];
                        return (
                          <button
                            key={seg.id}
                            type="button"
                            onClick={() => {
                              setIsPlaying(false);
                              setFrameIdx(seg.keyframeIndex);
                              setSelectedTrackId(seg.trackId);
                            }}
                            style={{ left: `${left}%`, width: `${width}%` }}
                            title={`${isBn ? seg.eventLabelBn : seg.eventLabel} (${seg.startSec.toFixed(1)}s–${seg.endSec.toFixed(1)}s)`}
                            className={`absolute top-0.5 bottom-0.5 cursor-pointer overflow-hidden rounded-sm border border-white/60 px-2 text-left text-[11px] font-semibold whitespace-nowrap text-white transition-opacity hover:opacity-95 ${
                              seg.qaFlagged
                                ? 'bg-amber-600 dark:bg-amber-600'
                                : palette.bar
                            }`}
                          >
                            <span className="block truncate leading-[24px]">
                              {seg.qaFlagged ? '⚑ ' : ''}
                              {isBn ? seg.eventLabelBn : seg.eventLabel}
                            </span>
                          </button>
                        );
                      })}
                      <span
                        aria-hidden="true"
                        style={{ left: `${playheadPct}%` }}
                        className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#0b1f3a] shadow-[0_0_0_1px_#fff] dark:bg-white dark:shadow-none"
                      />
                    </div>
                  </div>
                );
              })}

              <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
                <span />
                <div className="flex justify-between pt-0.5 font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  <span>00:00</span>
                  <span>00:03</span>
                  <span>00:06</span>
                  <span>00:09</span>
                  <span>00:12.0</span>
                </div>
              </div>
            </div>
          </div>

          {/* QA Checklist Footer */}
          <div className="border-t border-slate-200 bg-[#fafbfd] px-6 py-5 dark:border-slate-800 dark:bg-[#0f223d] sm:px-8">
            <h4 className="mb-3 text-[12.5px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
              {copy.vidChecklistTitle}
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 text-[14px] leading-snug text-slate-700 dark:text-slate-300 md:grid-cols-2">
              {(isBn ? sample.qaChecklistBn : sample.qaChecklist).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <p className="prose-justify mt-5 text-[13.5px] leading-[1.68] text-slate-500 dark:text-slate-400">
          {isBn ? sample.summaryNoteBn : sample.summaryNote}
        </p>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isBn ? frame.labelBn : frame.label}
          className="no-print-portfolio fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
        >
          <div className="w-full max-w-[1160px] overflow-hidden rounded-lg border border-slate-700 bg-slate-950 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 text-white">
              <span className="font-mono text-xs font-semibold">
                {isBn ? frame.labelBn : frame.label} · {frame.timecode}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={copy.vidClose}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {renderFrameCanvas(true)}
          </div>
        </div>
      )}
    </section>
  );
}
