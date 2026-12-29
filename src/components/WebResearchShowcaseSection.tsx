import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  FileSearch,
  GitBranch,
  SearchCheck,
} from 'lucide-react';
import {
  WEB_RESEARCH_BENCHMARK_SAMPLE,
  UI_COPY,
  type Locale,
} from '../data/portfolioData';

type ResearchViewMode = 'problem' | 'trail' | 'traps';

interface WebResearchShowcaseSectionProps {
  lang: Locale;
}

export function WebResearchShowcaseSection({
  lang,
}: WebResearchShowcaseSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const sample = WEB_RESEARCH_BENCHMARK_SAMPLE;
  const [mode, setMode] = useState<ResearchViewMode>('problem');

  const tabs: { id: ResearchViewMode; label: string }[] = [
    { id: 'problem', label: copy.wrTabProblem },
    { id: 'trail', label: copy.wrTabTrail },
    { id: 'traps', label: copy.wrTabTraps },
  ];

  return (
    <section
      id="web-research"
      className="border-b border-slate-200 bg-[#f6f8fb] py-20 transition-colors dark:border-slate-800 dark:bg-[#0c1a2e] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.wrKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.wrTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.wrLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.wrKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-[#07111f]"
          >
            {tabs.map((tab) => {
              const selected = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMode(tab.id)}
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1d4ed8] ${
                    selected
                      ? 'bg-[#0b1f3a] text-white dark:bg-blue-600'
                      : 'text-slate-600 hover:text-[#0b1f3a] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <article
          role="tabpanel"
          aria-label={tabs.find((t) => t.id === mode)?.label}
          className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#07111f]"
        >
          {/* Card Header */}
          <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 bg-[#fafbfd] px-6 py-5 dark:border-slate-800 dark:bg-[#0f223d] sm:px-8 lg:flex-row lg:flex-nowrap lg:items-center">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-[#1d4ed8] dark:border-slate-700 dark:bg-[#07111f] dark:text-blue-400">
                <SearchCheck className="h-4.5 w-4.5" aria-hidden="true" />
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

          {mode === 'problem' && (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              <div className="grid grid-cols-1 divide-y divide-slate-200 dark:divide-slate-800 lg:grid-cols-[1.15fr_0.85fr] lg:divide-x lg:divide-y-0">
                <div className="p-6 sm:p-8">
                  <p className="mb-2 flex items-center gap-2 text-[12.5px] font-bold tracking-[0.06em] text-[#1d4ed8] uppercase dark:text-blue-400">
                    <FileSearch className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {copy.wrPromptLabel}
                  </p>
                  <blockquote className="prose-justify border-l-2 border-[#1d4ed8] pl-4 text-[16px] leading-[1.78] text-[#0b1f3a] dark:border-blue-400 dark:text-slate-100">
                    “{isBn ? sample.promptBn : sample.prompt}”
                  </blockquote>
                  <p className="mt-4 text-[13.5px] leading-[1.68] text-slate-500 dark:text-slate-400">
                    {isBn ? sample.difficultyNoteBn : sample.difficultyNote}
                  </p>
                </div>

                <div className="flex flex-col justify-between bg-[#fafbfd] p-6 dark:bg-[#0c1a2e]/60 sm:p-8">
                  <div>
                    <p className="mb-2 text-[12.5px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
                      {copy.wrAnchorLabel}
                    </p>
                    <p className="text-[14.5px] leading-[1.72] text-slate-700 dark:text-slate-300">
                      {isBn ? sample.anchorFactBn : sample.anchorFact}
                    </p>
                  </div>

                  <div className="mt-6 rounded-md border border-[#1d4ed8]/25 bg-blue-50/45 p-4 dark:border-blue-500/30 dark:bg-blue-950/25">
                    <p className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold tracking-[0.06em] text-[#1d4ed8] uppercase dark:text-blue-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {copy.wrAnswerLabel}
                    </p>
                    <p className="font-display text-[19px] font-bold leading-snug text-[#0b1f3a] dark:text-slate-100">
                      {isBn ? sample.groundTruthAnswerBn : sample.groundTruthAnswer}
                    </p>
                    <p className="mt-1.5 font-mono text-[12px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {isBn ? sample.groundTruthMetaBn : sample.groundTruthMeta}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {mode === 'trail' && (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {sample.hops.map((hop) => (
                <div
                  key={hop.id}
                  className="grid grid-cols-1 gap-4 p-6 sm:p-7 lg:grid-cols-[120px_1fr_0.8fr] lg:items-start lg:gap-6"
                >
                  <div className="flex items-center gap-2 lg:flex-col lg:items-start lg:gap-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[13px] font-bold text-[#1d4ed8] tabular-nums dark:text-blue-400">
                      <GitBranch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      HOP {hop.hopNumber}
                    </span>
                    <span className="text-[12.5px] font-semibold leading-snug text-slate-500 dark:text-slate-400">
                      {isBn ? hop.pivotLabelBn : hop.pivotLabel}
                    </span>
                  </div>

                  <div>
                    <p className="mb-1.5 font-mono text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
                      <strong className="font-semibold text-slate-700 dark:text-slate-200">
                        {copy.wrHopPivotLabel}:
                      </strong>{' '}
                      {isBn ? hop.searchPivotBn : hop.searchPivot}
                    </p>
                    <p className="text-[15px] leading-[1.72] text-slate-800 dark:text-slate-100">
                      {isBn ? hop.findingBn : hop.finding}
                    </p>
                  </div>

                  <div className="rounded-md border border-slate-200 bg-[#f8fafc] p-4 dark:border-slate-700/80 dark:bg-[#0c1a2e]/70">
                    <p className="text-[11.5px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
                      {copy.wrHopSourceLabel}
                    </p>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#0b1f3a] dark:text-slate-100">
                      {hop.sourceName}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-[1.6] text-slate-600 dark:text-slate-300">
                      {isBn ? hop.sourceDetailBn : hop.sourceDetail}
                    </p>
                    <p className="mt-2.5 border-t border-slate-200/80 pt-2 text-[12px] leading-snug text-emerald-800 dark:border-slate-700/80 dark:text-emerald-300">
                      <strong className="font-semibold">
                        {copy.wrHopCheckLabel}:
                      </strong>{' '}
                      {isBn ? hop.verificationCheckBn : hop.verificationCheck}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {mode === 'traps' && (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {sample.failureModes.map((trap) => (
                <div
                  key={trap.id}
                  className="grid grid-cols-1 divide-y divide-slate-200 dark:divide-slate-800 lg:grid-cols-[0.8fr_1fr_1fr] lg:divide-x lg:divide-y-0"
                >
                  <div className="bg-[#fafbfd] p-6 dark:bg-[#0c1a2e]/50">
                    <p className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold tracking-[0.06em] text-amber-800 uppercase dark:text-amber-300">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {isBn ? 'ট্র্যাপ' : 'Failure Trap'}
                    </p>
                    <h4 className="font-display text-[17px] font-bold leading-snug text-[#0b1f3a] dark:text-slate-100">
                      {isBn ? trap.labelBn : trap.label}
                    </h4>
                  </div>

                  <div className="p-6">
                    <p className="mb-1.5 text-[12px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
                      {copy.wrTrapNaiveLabel}
                    </p>
                    <p className="text-[14.5px] leading-[1.7] text-slate-600 dark:text-slate-300">
                      {isBn ? trap.naiveFailureBn : trap.naiveFailure}
                    </p>
                  </div>

                  <div className="bg-blue-50/30 p-6 dark:bg-blue-950/15">
                    <p className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold tracking-[0.06em] text-[#1d4ed8] uppercase dark:text-blue-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {copy.wrTrapRealityLabel}
                    </p>
                    <p className="text-[14.5px] leading-[1.7] text-slate-800 dark:text-slate-100">
                      {isBn ? trap.verifiedRealityBn : trap.verifiedReality}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Audit Checklist */}
          <div className="border-t border-slate-200 bg-[#fafbfd] px-6 py-5 dark:border-slate-800 dark:bg-[#0f223d] sm:px-8">
            <h4 className="mb-3 text-[12.5px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
              {copy.wrChecklistTitle}
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 text-[14px] leading-snug text-slate-700 dark:text-slate-300 md:grid-cols-2">
              {(isBn ? sample.auditChecklistBn : sample.auditChecklist).map(
                (item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </article>

        <p className="prose-justify mt-5 text-[13.5px] leading-[1.68] text-slate-500 dark:text-slate-400">
          {isBn ? sample.summaryNoteBn : sample.summaryNote}
        </p>
      </div>
    </section>
  );
}
