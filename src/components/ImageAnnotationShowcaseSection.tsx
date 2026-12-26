import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Box,
  CheckCircle2,
  Eye,
  Maximize2,
  Tag,
  X,
} from 'lucide-react';
import {
  IMAGE_ANNOTATION_SAMPLES,
  UI_COPY,
  getAnnotationSampleById,
  getAnnotationStats,
  type AnnotationBox,
  type AnnotationCategory,
  type ImageAnnotationSample,
  type Locale,
} from '../data/portfolioData';

interface ImageAnnotationShowcaseSectionProps {
  lang: Locale;
}

const CATEGORY_COLORS: Record<
  AnnotationCategory,
  { stroke: string; fill: string; chipBg: string; dot: string }
> = {
  vehicle: {
    stroke: '#2563eb',
    fill: 'rgba(37, 99, 235, 0.14)',
    chipBg: '#1d4ed8',
    dot: 'bg-blue-600',
  },
  person: {
    stroke: '#059669',
    fill: 'rgba(5, 150, 105, 0.15)',
    chipBg: '#047857',
    dot: 'bg-emerald-600',
  },
  signal: {
    stroke: '#7c3aed',
    fill: 'rgba(124, 58, 237, 0.16)',
    chipBg: '#6d28d9',
    dot: 'bg-violet-600',
  },
  object: {
    stroke: '#0284c7',
    fill: 'rgba(2, 132, 199, 0.14)',
    chipBg: '#0369a1',
    dot: 'bg-sky-600',
  },
  ppe: {
    stroke: '#0d9488',
    fill: 'rgba(13, 148, 136, 0.16)',
    chipBg: '#0f766e',
    dot: 'bg-teal-600',
  },
  safety: {
    stroke: '#ea580c',
    fill: 'rgba(234, 88, 12, 0.16)',
    chipBg: '#c2410c',
    dot: 'bg-orange-600',
  },
};

function AnnotationCanvas({
  sample,
  activeBoxId,
  onSelectBox,
  showBoxes,
  showLabels,
  highlightFlagged,
  isBn,
}: {
  sample: ImageAnnotationSample;
  activeBoxId: string;
  onSelectBox: (id: string) => void;
  showBoxes: boolean;
  showLabels: boolean;
  highlightFlagged: boolean;
  isBn: boolean;
}) {
  return (
    <div className="relative aspect-[1200/896] w-full overflow-hidden bg-slate-950 select-none">
      <img
        src={sample.imageSrc}
        alt={sample.imageAlt}
        draggable={false}
        className="h-full w-full object-cover"
      />
      {showBoxes && (
        <svg
          viewBox={`0 0 ${sample.width} ${sample.height}`}
          className="absolute inset-0 h-full w-full"
          role="group"
          aria-label={isBn ? sample.titleBn : sample.title}
        >
          {sample.boxes.map((box) => {
            const palette = CATEGORY_COLORS[box.category];
            const isSelected = box.id === activeBoxId;
            const isFlagged = box.qaStatus === 'flagged';
            const useFlagTone = highlightFlagged && isFlagged;
            const strokeColor = useFlagTone ? '#d97706' : palette.stroke;
            const fillColor = useFlagTone
              ? 'rgba(217, 119, 6, 0.20)'
              : palette.fill;
            const badgeColor = useFlagTone ? '#b45309' : palette.chipBg;
            const shortName = box.badgeLabel ?? box.label;
            const labelText = isFlagged && highlightFlagged
              ? `⚑ ${box.id} · ${shortName}`
              : `${box.id} · ${shortName}`;
            const badgeWidth = Math.min(
              sample.width - 8,
              Math.max(102, Math.ceil(labelText.length * 8.4 + 20))
            );
            const badgeHeight = 26;
            let badgeX = box.x;
            let badgeY = box.y < 34 ? box.y + 4 : box.y - badgeHeight;
            if (box.badgeAnchor === 'right') {
              badgeX = box.x + box.w + 8;
              badgeY = Math.max(4, box.y + 4);
            } else if (box.badgeAnchor === 'bottom') {
              badgeX = box.x;
              badgeY = Math.min(sample.height - badgeHeight - 4, box.y + box.h + 4);
            }
            badgeX = Math.max(4, Math.min(badgeX, sample.width - badgeWidth - 4));
            const dimOther =
              Boolean(activeBoxId) && !isSelected && !(highlightFlagged && isFlagged);
            const cornerLen = Math.min(18, Math.min(box.w, box.h) * 0.28);

            return (
              <g
                key={box.id}
                role="button"
                tabIndex={0}
                aria-label={`${box.label} (${box.id})${isFlagged ? ' — QA flagged' : ''}`}
                onClick={() => onSelectBox(box.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectBox(box.id);
                  }
                }}
                className="cursor-pointer outline-none"
                style={{ opacity: dimOther ? 0.62 : 1, transition: 'opacity 150ms ease' }}
              >
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  fill={isSelected ? fillColor : 'transparent'}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 4.5 : useFlagTone ? 3.5 : 2.8}
                  strokeDasharray={useFlagTone ? '9 5' : undefined}
                />
                {/* Crisp corner ticks for precision inspection */}
                <path
                  d={`M ${box.x} ${box.y + cornerLen} V ${box.y} H ${box.x + cornerLen}
                      M ${box.x + box.w - cornerLen} ${box.y} H ${box.x + box.w} V ${box.y + cornerLen}
                      M ${box.x} ${box.y + box.h - cornerLen} V ${box.y + box.h} H ${box.x + cornerLen}
                      M ${box.x + box.w - cornerLen} ${box.y + box.h} H ${box.x + box.w} V ${box.y + box.h - cornerLen}`}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 2.6 : 1.6}
                  opacity={isSelected ? 0.95 : 0.72}
                />
                {showLabels && (
                  <g>
                    <rect
                      x={badgeX}
                      y={badgeY}
                      width={badgeWidth}
                      height={badgeHeight}
                      rx={3}
                      fill={badgeColor}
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
    </div>
  );
}

export function ImageAnnotationShowcaseSection({
  lang,
}: ImageAnnotationShowcaseSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const [activeSampleId, setActiveSampleId] = useState(
    IMAGE_ANNOTATION_SAMPLES[0].id
  );
  const sample = getAnnotationSampleById(IMAGE_ANNOTATION_SAMPLES, activeSampleId);
  const [activeBoxId, setActiveBoxId] = useState(sample.boxes[0].id);
  const [showBoxes, setShowBoxes] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [highlightFlagged, setHighlightFlagged] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const stats = getAnnotationStats(sample);
  const activeBox: AnnotationBox =
    sample.boxes.find((b) => b.id === activeBoxId) ?? sample.boxes[0];

  const handleSelectSample = (id: string) => {
    const next = getAnnotationSampleById(IMAGE_ANNOTATION_SAMPLES, id);
    setActiveSampleId(next.id);
    setActiveBoxId(next.boxes[0].id);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <section
      id="annotation"
      className="border-t border-slate-200 bg-[#f6f8fb] py-20 transition-colors dark:border-slate-800 dark:bg-[#0c1a2e] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[68ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.annoKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold leading-[1.22] tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.annoTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.annoLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.annoKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-[#07111f]"
          >
            {IMAGE_ANNOTATION_SAMPLES.map((item) => {
              const selected = item.id === sample.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectSample(item.id)}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap shrink-0 rounded px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1d4ed8] ${
                    selected
                      ? 'bg-[#0b1f3a] text-white dark:bg-blue-600'
                      : 'text-slate-600 hover:text-[#0b1f3a] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {isBn ? item.tabLabelBn : item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <article
          role="tabpanel"
          aria-label={isBn ? sample.tabLabelBn : sample.tabLabel}
          className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#07111f]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr]">
            {/* Left: Interactive Annotation Canvas + Controls + Object Selector */}
            <div className="flex flex-col border-b border-slate-200 dark:border-slate-800 lg:border-r lg:border-b-0">
              <AnnotationCanvas
                sample={sample}
                activeBoxId={activeBox.id}
                onSelectBox={setActiveBoxId}
                showBoxes={showBoxes}
                showLabels={showLabels}
                highlightFlagged={highlightFlagged}
                isBn={isBn}
              />

              {/* Layer toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#fafbfd] px-4 py-3 dark:border-slate-800 dark:bg-[#0f223d] sm:px-6">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={showBoxes}
                    onClick={() => setShowBoxes((v) => !v)}
                    className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border px-3 text-[12px] font-semibold transition-colors ${
                      showBoxes
                        ? 'border-[#0b1f3a] bg-[#0b1f3a] text-white dark:border-blue-500 dark:bg-blue-600'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-600 dark:bg-[#07111f] dark:text-slate-300'
                    }`}
                  >
                    <Box className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.annoShowBoxes}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={showLabels}
                    disabled={!showBoxes}
                    onClick={() => setShowLabels((v) => !v)}
                    className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border px-3 text-[12px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                      showLabels && showBoxes
                        ? 'border-[#1d4ed8] bg-[#eff6ff] text-[#1d4ed8] dark:border-blue-500/60 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-600 dark:bg-[#07111f] dark:text-slate-300'
                    }`}
                  >
                    <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.annoShowLabels}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={highlightFlagged}
                    disabled={!showBoxes}
                    onClick={() => setHighlightFlagged((v) => !v)}
                    className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border px-3 text-[12px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                      highlightFlagged && showBoxes
                        ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500/60 dark:bg-amber-950/50 dark:text-amber-300'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-600 dark:bg-[#07111f] dark:text-slate-300'
                    }`}
                  >
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.annoHighlightFlagged}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-white px-3 text-[12px] font-semibold text-[#0b1f3a] transition-colors hover:border-[#0b1f3a] dark:border-slate-600 dark:bg-[#07111f] dark:text-slate-100 dark:hover:border-slate-400"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.annoFullscreen}</span>
                </button>
              </div>

              {/* Object selector chips */}
              <div className="border-t border-slate-200 px-4 py-3.5 dark:border-slate-800 sm:px-6">
                <p className="prose-justify mb-2.5 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                  {copy.annoSelectPrompt}
                </p>
                <div className="flex flex-wrap gap-2">
                  {sample.boxes.map((box) => {
                    const selected = box.id === activeBox.id;
                    const flagged = box.qaStatus === 'flagged';
                    const dotColor = flagged
                      ? 'bg-amber-500'
                      : CATEGORY_COLORS[box.category].dot;
                    return (
                      <button
                        key={box.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveBoxId(box.id)}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                          selected
                            ? 'border-[#0b1f3a] bg-[#0b1f3a] text-white dark:border-blue-500 dark:bg-blue-600'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0c1a2e] dark:text-slate-200 dark:hover:border-slate-500'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${dotColor}`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] opacity-80">
                          {box.id}
                        </span>
                        <span>{isBn ? box.labelBn : box.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Taxonomy Inspector & Scene QA Checklist */}
            <div className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="mb-2 text-[12.5px] font-semibold tracking-[0.04em] text-[#1d4ed8] dark:text-blue-400">
                  {isBn ? sample.disciplineBn : sample.discipline}
                </p>
                <h3 className="mb-2.5 font-display text-[21px] font-bold leading-snug tracking-tight text-[#0b1f3a] dark:text-slate-100">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
                <p className="prose-justify mb-5 text-[14.5px] leading-[1.68] text-slate-600 dark:text-slate-300">
                  {isBn ? sample.summaryBn : sample.summary}
                </p>

                {/* Scene KPI strip */}
                <dl className="mb-6 grid grid-cols-4 gap-2 rounded-md border border-slate-200 bg-[#fafbfd] p-3 text-center dark:border-slate-800 dark:bg-[#0c1a2e]">
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {copy.annoStatsTotal}
                    </dt>
                    <dd className="font-mono text-[16px] font-bold text-[#0b1f3a] tabular-nums dark:text-slate-100">
                      {stats.totalBoxes}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {copy.annoStatsVerified}
                    </dt>
                    <dd className="font-mono text-[16px] font-bold text-[#166534] tabular-nums dark:text-emerald-400">
                      {stats.verifiedCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {copy.annoStatsFlagged}
                    </dt>
                    <dd className="font-mono text-[16px] font-bold text-amber-700 tabular-nums dark:text-amber-400">
                      {stats.flaggedCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {copy.annoStatsClasses}
                    </dt>
                    <dd className="font-mono text-[16px] font-bold text-[#1d4ed8] tabular-nums dark:text-blue-400">
                      {stats.uniqueClasses}
                    </dd>
                  </div>
                </dl>

                {/* Active Object Inspector */}
                <div className="mb-6 rounded-md border border-slate-200 bg-[#fafbfd] p-4 dark:border-slate-700 dark:bg-[#0c1a2e]">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-700/80">
                    <div>
                      <p className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {copy.annoInspectorTitle} · {activeBox.id}
                      </p>
                      <h4 className="font-display text-[17px] font-bold text-[#0b1f3a] dark:text-slate-100">
                        {isBn ? activeBox.labelBn : activeBox.label}
                      </h4>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-[11.5px] font-semibold ${
                        activeBox.qaStatus === 'flagged'
                          ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {activeBox.qaStatus === 'flagged' ? (
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {activeBox.qaStatus === 'flagged'
                          ? copy.annoQaStatusFlagged
                          : copy.annoQaStatusVerified}
                      </span>
                    </span>
                  </div>

                  <p className="font-mono mb-3 text-[11.5px] text-slate-500 tabular-nums dark:text-slate-400">
                    bbox: [{activeBox.x}, {activeBox.y}, {activeBox.w}, {activeBox.h}] px
                  </p>

                  <p className="mb-2 text-[11.5px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
                    {copy.annoAttributesTitle}
                  </p>
                  <dl className="mb-3.5 divide-y divide-slate-200/80 rounded border border-slate-200 bg-white text-[13px] dark:divide-slate-700/80 dark:border-slate-700 dark:bg-[#07111f]">
                    {activeBox.attributes.map((attr) => (
                      <div
                        key={attr.key}
                        className="flex items-center justify-between gap-3 px-3 py-1.5"
                      >
                        <dt className="font-medium text-slate-500 dark:text-slate-400">
                          {isBn ? attr.keyBn : attr.key}
                        </dt>
                        <dd className="font-semibold text-[#0b1f3a] dark:text-slate-100">
                          {isBn ? attr.valueBn : attr.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mb-1 text-[11.5px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
                    {copy.annoQaNoteTitle}
                  </p>
                  <p className="prose-justify text-[13.5px] leading-[1.6] text-slate-700 dark:text-slate-200">
                    {isBn ? activeBox.qaNoteBn : activeBox.qaNote}
                  </p>
                </div>

                {/* Scene QA summary */}
                <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                  <h4 className="mb-2.5 text-[12px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
                    {copy.annoQaSummaryTitle}
                  </h4>
                  <ul className="space-y-2 text-[13.5px] leading-[1.58] text-slate-600 dark:text-slate-300">
                    {(isBn ? sample.qaSummaryBn : sample.qaSummary).map((item) => (
                      <li key={item} className="prose-justify flex items-start gap-2.5">
                        <Eye
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#166534] dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1 prose-justify">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>

        <p className="prose-justify mt-5 text-[13.5px] leading-[1.65] text-slate-500 dark:text-slate-400">
          {copy.annoNote}
        </p>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isBn ? sample.titleBn : sample.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111f]/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="flex w-full max-w-[1080px] flex-col overflow-hidden rounded-lg border border-slate-700 bg-[#0b172a] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-slate-700/80 px-5 py-3.5">
              <div>
                <p className="text-[11.5px] font-semibold text-blue-400">
                  {isBn ? sample.disciplineBn : sample.discipline}
                </p>
                <h3 className="font-display text-[17px] font-bold text-white">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={copy.annoClose}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-slate-600 text-slate-200 transition-colors hover:border-slate-400 hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <AnnotationCanvas
              sample={sample}
              activeBoxId={activeBox.id}
              onSelectBox={setActiveBoxId}
              showBoxes={showBoxes}
              showLabels={showLabels}
              highlightFlagged={highlightFlagged}
              isBn={isBn}
            />
          </div>
        </div>
      )}
    </section>
  );
}
