import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Eye,
  Maximize2,
  MoveHorizontal,
  X,
} from 'lucide-react';
import {
  RETOUCHING_SAMPLES,
  UI_COPY,
  getRetouchingSampleById,
  type Locale,
  type RetouchingSample,
} from '../data/portfolioData';

interface RetouchingShowcaseSectionProps {
  lang: Locale;
}

interface CompareSliderProps {
  sample: RetouchingSample;
  split: number;
  onChangeSplit: (next: number) => void;
  beforeLabel: string;
  afterLabel: string;
  dragHint: string;
  isFullscreen?: boolean;
}

function BeforeAfterSlider({
  sample,
  split,
  onChangeSplit,
  beforeLabel,
  afterLabel,
  dragHint,
  isFullscreen = false,
}: CompareSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    onChangeSplit(Math.max(0, Math.min(100, Math.round(raw * 10) / 10)));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
      className={`group relative w-full cursor-ew-resize select-none overflow-hidden bg-slate-900 touch-none ${
        isFullscreen ? 'aspect-[4/3] max-h-[76vh]' : 'aspect-[4/3]'
      }`}
    >
      {/* After image (base layer) */}
      <img
        src={sample.afterSrc}
        alt={sample.afterAlt}
        draggable={false}
        className="pointer-events-none block h-full w-full object-cover"
      />

      {/* Before image (clipped overlay — zero stretch, pixel-aligned) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <img
          src={sample.beforeSrc}
          alt={sample.beforeAlt}
          draggable={false}
          className="block h-full w-full object-cover"
        />
      </div>

      {/* Corner labels */}
      <span
        className={`pointer-events-none absolute top-3.5 left-3.5 rounded-sm bg-[#07111f]/80 px-2.5 py-1 text-[11.5px] font-semibold tracking-[0.06em] text-white backdrop-blur-sm transition-opacity ${
          split < 10 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {beforeLabel}
      </span>
      <span
        className={`pointer-events-none absolute top-3.5 right-3.5 rounded-sm bg-[#07111f]/80 px-2.5 py-1 text-[11.5px] font-semibold tracking-[0.06em] text-white backdrop-blur-sm transition-opacity ${
          split > 90 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {afterLabel}
      </span>

      {/* Divider line & circular handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
        style={{ left: `${split}%` }}
        aria-hidden="true"
      >
        <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0b1f3a]/90 text-white shadow-lg transition-transform group-hover:scale-105">
          <MoveHorizontal className="h-4 w-4" />
        </span>
      </div>

      {/* Accessible range input for keyboard & screen readers */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(split)}
        onChange={(e) => onChangeSplit(Number(e.target.value))}
        aria-label={dragHint}
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:bottom-3 focus-visible:left-1/2 focus-visible:-translate-x-1/2 focus-visible:z-20"
      />
    </div>
  );
}

export function RetouchingShowcaseSection({
  lang,
}: RetouchingShowcaseSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const [selectedId, setSelectedId] = useState(RETOUCHING_SAMPLES[0].id);
  const [split, setSplit] = useState(50);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const sample = getRetouchingSampleById(RETOUCHING_SAMPLES, selectedId);

  const handleSelectSample = (id: string) => {
    setSelectedId(id);
    setSplit(50);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <section
      id="retouching"
      className="border-b border-slate-200 bg-white py-20 transition-colors dark:border-slate-800 dark:bg-[#07111f] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.retouchKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold leading-[1.22] tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.retouchTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.retouchLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.retouchKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-slate-200 bg-[#f6f8fb] p-1 dark:border-slate-700 dark:bg-[#0c1a2e]"
          >
            {RETOUCHING_SAMPLES.map((item) => {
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
          className="overflow-hidden rounded-lg border border-slate-200 bg-[#fafbfd] dark:border-slate-800 dark:bg-[#0c1a2e]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr]">
            {/* Interactive Comparison Viewer */}
            <div className="flex flex-col border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#07111f] lg:border-r lg:border-b-0">
              <BeforeAfterSlider
                sample={sample}
                split={split}
                onChangeSplit={setSplit}
                beforeLabel={copy.retouchBefore}
                afterLabel={copy.retouchAfter}
                dragHint={copy.retouchDragHint}
              />

              {/* Controls bar under image */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#fafbfd] px-4 py-3 dark:border-slate-800 dark:bg-[#0f223d] sm:px-6">
                <p className="text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
                  {copy.retouchDragHint}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Comparison position"
                    className="inline-flex items-center rounded border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-[#07111f]"
                  >
                    {[
                      { label: isBn ? 'আগে' : 'Before', value: 100 },
                      { label: '50 / 50', value: 50 },
                      { label: isBn ? 'পরে' : 'After', value: 0 },
                    ].map((preset) => {
                      const active = Math.abs(split - preset.value) < 3;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setSplit(preset.value)}
                          className={`min-h-[30px] cursor-pointer rounded-sm px-2.5 text-[11.5px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#0b1f3a] text-white dark:bg-blue-600'
                              : 'text-slate-600 hover:text-[#0b1f3a] dark:text-slate-300 dark:hover:text-white'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-white px-3 text-[12px] font-semibold text-[#0b1f3a] transition-colors hover:border-[#0b1f3a] dark:border-slate-600 dark:bg-[#07111f] dark:text-slate-100 dark:hover:border-slate-400"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.retouchFullscreen}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Technical Breakdown & Visual QA Panel */}
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="mb-2 text-[12.5px] font-semibold tracking-[0.04em] text-[#1d4ed8] dark:text-blue-400">
                  {isBn ? sample.disciplineBn : sample.discipline}
                </p>
                <h3 className="mb-3 font-display text-[22px] font-bold leading-snug tracking-tight text-[#0b1f3a] dark:text-slate-100">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
                <p className="prose-justify mb-6 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
                  {isBn ? sample.summaryBn : sample.summary}
                </p>

                <div className="mb-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <h4 className="mb-3 text-[12.5px] font-bold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                    {copy.retouchTechniquesLabel}
                  </h4>
                  <ul className="space-y-2.5 text-[14px] leading-[1.6] text-slate-700 dark:text-slate-200">
                    {(isBn ? sample.techniquesBn : sample.techniques).map(
                      (tech) => (
                        <li key={tech} className="prose-justify flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400"
                            aria-hidden="true"
                          />
                          <span className="min-w-0 flex-1 prose-justify">{tech}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                  <h4 className="mb-3 text-[12.5px] font-bold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                    {copy.retouchQaLabel}
                  </h4>
                  <ul className="space-y-2 text-[14px] leading-[1.6] text-slate-600 dark:text-slate-300">
                    {(isBn ? sample.qaChecksBn : sample.qaChecks).map(
                      (check) => (
                        <li key={check} className="prose-justify flex items-start gap-2.5">
                          <Eye
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#166534] dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span className="min-w-0 flex-1 prose-justify">{check}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>

        <p className="prose-justify mt-5 text-[13.5px] leading-[1.65] text-slate-500 dark:text-slate-400">
          {copy.retouchNote}
        </p>
      </div>

      {/* Fullscreen Comparison Lightbox Modal */}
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
          <div className="flex w-full max-w-[1060px] flex-col overflow-hidden rounded-lg border border-slate-700 bg-[#0b172a] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-slate-700/80 px-5 py-3.5">
              <div>
                <p className="text-[11.5px] font-semibold text-blue-400">
                  {isBn ? sample.tabLabelBn : sample.tabLabel}
                </p>
                <h3 className="font-display text-[17px] font-bold text-white">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded border border-slate-600 bg-[#07111f] px-3.5 text-xs font-semibold text-slate-100 transition-colors hover:border-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>{copy.retouchClose}</span>
              </button>
            </div>
            <BeforeAfterSlider
              sample={sample}
              split={split}
              onChangeSplit={setSplit}
              beforeLabel={copy.retouchBefore}
              afterLabel={copy.retouchAfter}
              dragHint={copy.retouchDragHint}
              isFullscreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
