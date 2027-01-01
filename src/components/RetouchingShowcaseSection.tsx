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
      className={`group relative w-full cursor-ew-resize select-none overflow-hidden bg-[#07171a] touch-none ${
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

      {/* Subtle studio corner tags */}
      <span
        className={`pointer-events-none absolute top-3.5 left-3.5 rounded-[3px] border border-white/15 bg-[#07171a]/82 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase text-[#e6f7f8] backdrop-blur-sm transition-opacity ${
          split < 12 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {beforeLabel}
      </span>
      <span
        className={`pointer-events-none absolute top-3.5 right-3.5 rounded-[3px] border border-[#3fb8bf]/40 bg-[#0e747a]/90 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase text-white backdrop-blur-sm transition-opacity ${
          split > 88 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {afterLabel}
      </span>

      {/* Divider line & precision teal ring handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_16px_rgba(7,23,26,0.6)]"
        style={{ left: `${split}%` }}
        aria-hidden="true"
      >
        <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#3fb8bf] bg-[#0c2b2f]/95 text-white shadow-[0_6px_20px_rgba(7,23,26,0.55)] ring-4 ring-white/35 transition-transform group-hover:scale-105">
          <MoveHorizontal className="h-4 w-4 text-[#7fe0e6]" />
        </span>
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-[3px] bg-[#0c2b2f]/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#b8ecee] tabular-nums shadow">
          {Math.round(split)}%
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
      className="band-icy-wash border-b border-[#d5e6e8] py-20 transition-colors dark:border-[#1c4148] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="lg:max-w-[66ch]">
            <p className="kicker-dash mb-3">{copy.retouchKicker}</p>
            <h2 className="ref-h2 mb-3 text-3xl font-bold leading-[1.2] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.retouchTitle}
            </h2>
            <p className="prose-justify text-[16px] leading-[1.72] text-[#465b5f] dark:text-[#bdd2d4]">
              {copy.retouchLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.retouchKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-[6px] border border-[#c9dfe1] bg-white p-1 shadow-[0_6px_18px_-14px_rgba(12,43,47,0.22)] dark:border-[#1c4148] dark:bg-[#0f2a2f]"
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
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] px-3.5 py-2 text-xs font-semibold tracking-[0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0e747a] ${
                    selected
                      ? 'bg-[#0e747a] text-white shadow-sm dark:bg-[#198f96]'
                      : 'text-[#465b5f] hover:bg-[#eff7f7] hover:text-[#0c2226] dark:text-[#bdd2d4] dark:hover:bg-[#13343a] dark:hover:text-white'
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
          className="overflow-hidden rounded-[10px] border border-[#c9dfe1] bg-white shadow-[0_18px_44px_-28px_rgba(12,43,47,0.26)] dark:border-[#1c4148] dark:bg-[#0f2a2f]"
        >
          {/* Dark-teal studio Lightroom console chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0c2b2f] px-4 py-3 text-white sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3fb8bf]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#2b6f75]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#1e4f54]" />
              </div>
              <span className="truncate font-mono text-[11.5px] font-medium tracking-[0.04em] text-[#b8ecee]">
                {isBn ? sample.tabLabelBn : sample.tabLabel} ·{' '}
                {isBn ? sample.disciplineBn : sample.discipline}
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
              <span className="text-[#9fd6d9]">
                {copy.retouchBefore}: <strong className="text-white">{Math.round(split)}%</strong>
              </span>
              <span className="text-[#2b6f75]" aria-hidden="true">|</span>
              <span className="text-[#9fd6d9]">
                {copy.retouchAfter}:{' '}
                <strong className="text-[#7fe0e6]">{Math.round(100 - split)}%</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr]">
            {/* Interactive Comparison Viewer */}
            <div className="flex flex-col border-b border-[#d5e6e8] bg-white dark:border-[#1c4148] dark:bg-[#07171a] lg:border-r lg:border-b-0">
              <BeforeAfterSlider
                sample={sample}
                split={split}
                onChangeSplit={setSplit}
                beforeLabel={copy.retouchBefore}
                afterLabel={copy.retouchAfter}
                dragHint={copy.retouchDragHint}
              />

              {/* Controls bar under image */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d5e6e8] bg-[#f4fafa] px-4 py-3 dark:border-[#1c4148] dark:bg-[#0d262a] sm:px-6">
                <p className="text-[12.5px] font-medium text-[#52696d] dark:text-[#9ec2c5]">
                  {copy.retouchDragHint}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Comparison position"
                    className="inline-flex items-center rounded-[4px] border border-[#c9dfe1] bg-white p-0.5 dark:border-[#24525a] dark:bg-[#07171a]"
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
                          className={`min-h-[30px] cursor-pointer rounded-[3px] px-2.5 text-[11.5px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                              : 'text-[#465b5f] hover:text-[#0c2226] dark:text-[#bdd2d4] dark:hover:text-white'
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
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#b9d4d7] bg-white px-3 text-[12px] font-semibold text-[#0c2226] transition-colors hover:border-[#0e747a] hover:text-[#0e747a] dark:border-[#24525a] dark:bg-[#07171a] dark:text-[#e6f4f5] dark:hover:border-[#3fb8bf]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.retouchFullscreen}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Technical Breakdown & Visual QA Panel */}
            <div className="flex flex-col justify-between bg-[#f9fcfc] p-6 dark:bg-[#0f2a2f] sm:p-8">
              <div>
                <p className="mb-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#0e747a] dark:text-[#56cbd2]">
                  {isBn ? sample.disciplineBn : sample.discipline}
                </p>
                <h3 className="mb-3 font-display text-[22px] font-bold leading-snug tracking-[-0.015em] text-[#0c2226] dark:text-[#f0f9f9]">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
                <p className="prose-justify mb-6 text-[14.5px] leading-[1.7] text-[#465b5f] dark:text-[#bdd2d4]">
                  {isBn ? sample.summaryBn : sample.summary}
                </p>

                <div className="mb-6 border-t border-[#d5e6e8] pt-5 dark:border-[#1c4148]">
                  <h4 className="mb-3 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#61767a] dark:text-[#8eb5b8]">
                    {copy.retouchTechniquesLabel}
                  </h4>
                  <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#2c4448] dark:text-[#d6e8ea]">
                    {(isBn ? sample.techniquesBn : sample.techniques).map(
                      (tech) => (
                        <li key={tech} className="prose-justify flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[3px] bg-[#0e747a]/12 text-[#0e747a] dark:bg-[#3fb8bf]/20 dark:text-[#56cbd2]">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1 prose-justify">{tech}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="border-t border-[#d5e6e8] pt-5 dark:border-[#1c4148]">
                  <h4 className="mb-3 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#61767a] dark:text-[#8eb5b8]">
                    {copy.retouchQaLabel}
                  </h4>
                  <ul className="space-y-2 text-[14px] leading-[1.6] text-[#465b5f] dark:text-[#bdd2d4]">
                    {(isBn ? sample.qaChecksBn : sample.qaChecks).map(
                      (check) => (
                        <li key={check} className="prose-justify flex items-start gap-2.5">
                          <Eye
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e] dark:text-emerald-400"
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

        <p className="prose-justify mt-5 text-[13.5px] leading-[1.65] text-[#61767a] dark:text-[#8eb5b8]">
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
          className="no-print-portfolio fixed inset-0 z-50 flex items-center justify-center bg-[#07171a]/92 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="flex w-full max-w-[1060px] flex-col overflow-hidden rounded-[10px] border border-[#1c4148] bg-[#0c2b2f] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#1c4148] px-5 py-3.5">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#56cbd2]">
                  {isBn ? sample.tabLabelBn : sample.tabLabel}
                </p>
                <h3 className="font-display text-[18px] font-bold text-white">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#2b6f75] bg-[#07171a] px-3.5 text-xs font-semibold text-[#e6f4f5] transition-colors hover:border-[#56cbd2] hover:text-white"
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
