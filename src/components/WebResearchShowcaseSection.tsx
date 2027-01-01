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
      className="border-b border-[#d5e6e8] bg-white py-20 transition-colors dark:border-[#1c4148] dark:bg-[#07171a] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="lg:max-w-[66ch]">
            <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.wrKicker}
            </p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.wrTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
              {copy.wrLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.wrKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-[6px] border border-[#d5e6e8] bg-[#f0f7f8] p-1 dark:border-[#1c4148] dark:bg-[#0b2125]"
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
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-[4px] px-3.5 py-2 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0e747a] ${
                    selected
                      ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                      : 'text-[#465b5f] hover:text-[#0c2226] dark:text-[#bdd2d4] dark:hover:text-white'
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
          className="overflow-hidden rounded-[10px] border border-[#cfe3e5] bg-white shadow-[0_24px_60px_-32px_rgba(12,34,38,0.22)] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none"
        >
          {/* Dossier Case Header */}
          <div className="flex flex-col items-start justify-between gap-4 bg-[#0c2b2f] px-6 py-5 text-white sm:px-8 lg:flex-row lg:flex-nowrap lg:items-center">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] bg-[#0e747a] text-white">
                <SearchCheck className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[19px] font-bold leading-snug text-white">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
                <p className="mt-0.5 text-[13px] leading-relaxed text-[#c6e6e8]">
                  {isBn ? sample.contextBn : sample.context}
                </p>
              </div>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-[4px] border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[12px] font-semibold text-white tabular-nums">
              {isBn ? sample.metaBadgeBn : sample.metaBadge}
            </span>
          </div>

          {mode === 'problem' && (
            <div className="grid grid-cols-1 divide-y divide-[#d5e6e8] dark:divide-[#1c4148] lg:grid-cols-[1.16fr_0.84fr] lg:divide-x lg:divide-y-0">
              <div className="p-6 sm:p-8">
                <p className="mb-3 flex items-center gap-2 font-mono text-[11.5px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                  <FileSearch className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {copy.wrPromptLabel}
                </p>
                <div className="rounded-[6px] border border-[#cde3e5] bg-[#f4fafa] p-5 dark:border-[#1c4148] dark:bg-[#0b2125]">
                  <blockquote className="prose-justify font-display text-[18px] leading-[1.68] font-medium text-[#0c2226] dark:text-[#f0f9f9]">
                    “{isBn ? sample.promptBn : sample.prompt}”
                  </blockquote>
                </div>
                <p className="mt-4 text-[13.5px] leading-[1.7] text-[#61767a] dark:text-[#98b6b9]">
                  {isBn ? sample.difficultyNoteBn : sample.difficultyNote}
                </p>
              </div>

              <div className="flex flex-col justify-between bg-[#f9fcfc] p-6 dark:bg-[#0b2125]/70 sm:p-8">
                <div>
                  <p className="mb-2 font-mono text-[11.5px] font-bold tracking-[0.08em] text-[#61767a] uppercase dark:text-[#98b6b9]">
                    {copy.wrAnchorLabel}
                  </p>
                  <p className="text-[14.5px] leading-[1.74] text-[#465b5f] dark:text-[#bdd2d4]">
                    {isBn ? sample.anchorFactBn : sample.anchorFact}
                  </p>
                </div>

                <div className="mt-6 rounded-[6px] border border-[#0e747a]/30 bg-[#e9f5f5] p-5 dark:border-[#3fb8bf]/35 dark:bg-[#11373e]">
                  <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[11.5px] font-bold tracking-[0.07em] text-[#0e747a] uppercase dark:text-[#56cbd2]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {copy.wrAnswerLabel}
                  </p>
                  <p className="font-display text-[21px] font-bold leading-snug text-[#0c2226] dark:text-[#f0f9f9]">
                    {isBn ? sample.groundTruthAnswerBn : sample.groundTruthAnswer}
                  </p>
                  <p className="mt-1.5 font-mono text-[12px] leading-relaxed text-[#465b5f] dark:text-[#bdd2d4]">
                    {isBn ? sample.groundTruthMetaBn : sample.groundTruthMeta}
                  </p>
                </div>
              </div>
            </div>
          )}

          {mode === 'trail' && (
            <div className="relative p-6 sm:p-8">
              <div className="space-y-6">
                {sample.hops.map((hop, idx) => (
                  <div
                    key={hop.id}
                    className="relative grid grid-cols-1 gap-4 lg:grid-cols-[150px_1fr_0.82fr] lg:items-start lg:gap-6"
                  >
                    {/* Connected vertical line between nodes */}
                    {idx < sample.hops.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute top-10 bottom-[-24px] left-4 hidden w-[2px] bg-[#c8e1e3] lg:block dark:bg-[#214c54]"
                      />
                    )}

                    <div className="flex items-start gap-3">
                      <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0e747a] font-mono text-[12.5px] font-bold text-white shadow-sm dark:bg-[#198f96]">
                        {hop.hopNumber}
                      </span>
                      <div className="pt-0.5">
                        <span className="inline-flex items-center gap-1 font-mono text-[11.5px] font-bold text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                          <GitBranch className="h-3 w-3 shrink-0" aria-hidden="true" />
                          HOP {hop.hopNumber}
                        </span>
                        <p className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[#465b5f] dark:text-[#bdd2d4]">
                          {isBn ? hop.pivotLabelBn : hop.pivotLabel}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="rounded-[5px] border border-[#dcebed] bg-[#f4fafa] px-3.5 py-2 font-mono text-[12px] leading-relaxed text-[#465b5f] dark:border-[#1c4148] dark:bg-[#0b2125] dark:text-[#a8c6c9]">
                        <strong className="font-bold text-[#0e747a] dark:text-[#56cbd2]">
                          {copy.wrHopPivotLabel}:
                        </strong>{' '}
                        {isBn ? hop.searchPivotBn : hop.searchPivot}
                      </div>
                      <p className="text-[15px] leading-[1.72] text-[#22393d] dark:text-[#e3f2f3]">
                        {isBn ? hop.findingBn : hop.finding}
                      </p>
                    </div>

                    <div className="rounded-[6px] border border-[#d5e6e8] bg-[#f9fcfc] p-4 dark:border-[#1c4148] dark:bg-[#0b2125]">
                      <p className="font-mono text-[11px] font-bold tracking-[0.07em] text-[#61767a] uppercase dark:text-[#98b6b9]">
                        {copy.wrHopSourceLabel}
                      </p>
                      <p className="mt-1 text-[14px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                        {hop.sourceName}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-[1.6] text-[#465b5f] dark:text-[#bdd2d4]">
                        {isBn ? hop.sourceDetailBn : hop.sourceDetail}
                      </p>
                      <p className="mt-2.5 flex items-start gap-1.5 border-t border-[#e2eeef] pt-2 text-[12px] leading-snug font-medium text-[#0e747a] dark:border-[#1c4148] dark:text-[#56cbd2]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          <strong className="font-bold">{copy.wrHopCheckLabel}:</strong>{' '}
                          {isBn ? hop.verificationCheckBn : hop.verificationCheck}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mode === 'traps' && (
            <div className="divide-y divide-[#d5e6e8] dark:divide-[#1c4148]">
              {sample.failureModes.map((trap) => (
                <div
                  key={trap.id}
                  className="grid grid-cols-1 divide-y divide-[#d5e6e8] dark:divide-[#1c4148] lg:grid-cols-[0.8fr_1fr_1fr] lg:divide-x lg:divide-y-0"
                >
                  <div className="bg-[#f9fcfc] p-6 dark:bg-[#0b2125]/60">
                    <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[11.5px] font-bold tracking-[0.06em] text-amber-800 uppercase dark:text-amber-300">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {isBn ? 'ট্র্যাপ' : 'Failure Trap'}
                    </p>
                    <h4 className="font-display text-[19px] font-bold leading-snug text-[#0c2226] dark:text-[#f0f9f9]">
                      {isBn ? trap.labelBn : trap.label}
                    </h4>
                  </div>

                  <div className="bg-amber-50/35 p-6 dark:bg-amber-950/12">
                    <p className="mb-1.5 font-mono text-[11.5px] font-bold tracking-[0.06em] text-amber-800 uppercase dark:text-amber-300">
                      {copy.wrTrapNaiveLabel}
                    </p>
                    <p className="text-[14.5px] leading-[1.7] text-[#465b5f] dark:text-[#bdd2d4]">
                      {isBn ? trap.naiveFailureBn : trap.naiveFailure}
                    </p>
                  </div>

                  <div className="bg-[#edf7f7]/75 p-6 dark:bg-[#113339]/55">
                    <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[11.5px] font-bold tracking-[0.06em] text-[#0e747a] uppercase dark:text-[#56cbd2]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {copy.wrTrapRealityLabel}
                    </p>
                    <p className="text-[14.5px] leading-[1.7] text-[#0c2226] dark:text-[#e3f2f3]">
                      {isBn ? trap.verifiedRealityBn : trap.verifiedReality}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Audit Checklist */}
          <div className="border-t border-[#d5e6e8] bg-[#f4fafa] px-6 py-5 dark:border-[#1c4148] dark:bg-[#13343a] sm:px-8">
            <h4 className="mb-3 font-mono text-[11.5px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.wrChecklistTitle}
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 text-[14px] leading-snug text-[#465b5f] dark:text-[#bdd2d4] md:grid-cols-2">
              {(isBn ? sample.auditChecklistBn : sample.auditChecklist).map(
                (item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0e747a] dark:text-[#3fb8bf]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </article>

        <p className="prose-justify mt-5 text-[13.5px] leading-[1.68] text-[#61767a] dark:text-[#98b6b9]">
          {isBn ? sample.summaryNoteBn : sample.summaryNote}
        </p>
      </div>
    </section>
  );
}
