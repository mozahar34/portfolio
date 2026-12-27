import { useState } from 'react';
import { AudioLines, Check, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  AUDIO_TRANSCRIPTION_QA_SAMPLE,
  UI_COPY,
  type Locale,
} from '../data/portfolioData';

type ViewMode = 'split' | 'raw' | 'audited';

interface TranscriptionQaSectionProps {
  lang: Locale;
}

export function TranscriptionQaSection({ lang }: TranscriptionQaSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const sample = AUDIO_TRANSCRIPTION_QA_SAMPLE;
  const [mode, setMode] = useState<ViewMode>('split');

  const tabs: { id: ViewMode; label: string }[] = [
    { id: 'split', label: copy.txQaModeSplit },
    { id: 'raw', label: copy.txQaModeRaw },
    { id: 'audited', label: copy.txQaModeAudited },
  ];

  const renderHighlightedTags = (text: string) => {
    const parts = text.split(/(\[(?:pause|laughter|noise|REDACTED_[A-Z]+)\])/g);
    return parts.map((part, idx) => {
      if (/^\[(?:pause|laughter|noise)\]$/.test(part)) {
        return (
          <mark
            key={`${part}-${idx}`}
            className="mx-0.5 inline-block rounded bg-blue-100 px-1.5 py-0.5 font-mono text-[12px] font-semibold text-[#1d4ed8] dark:bg-blue-950/70 dark:text-blue-300"
          >
            {part}
          </mark>
        );
      }
      if (/^\[REDACTED_[A-Z]+\]$/.test(part)) {
        return (
          <mark
            key={`${part}-${idx}`}
            className="mx-0.5 inline-block rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[12px] font-semibold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300"
          >
            {part}
          </mark>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <section
      id="transcription-qa"
      className="border-b border-slate-200 bg-white py-20 transition-colors dark:border-slate-800 dark:bg-[#07111f] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.txQaKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.txQaTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.txQaLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.txQaKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-slate-200 bg-[#f6f8fb] p-1 dark:border-slate-700 dark:bg-[#0c1a2e]"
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

        <article className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0c1a2e]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#fafbfd] px-6 py-5 dark:border-slate-800 dark:bg-[#0f223d] sm:px-8">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-[#1d4ed8] dark:border-slate-700 dark:bg-[#07111f] dark:text-blue-400">
                <AudioLines className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-[18px] font-bold leading-snug text-[#0b1f3a] dark:text-slate-100">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
                <p className="prose-justify mt-0.5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {isBn ? sample.contextBn : sample.context}
                </p>
              </div>
            </div>
            <span className="font-mono shrink-0 rounded border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-600 tabular-nums dark:border-slate-700 dark:bg-[#07111f] dark:text-slate-300">
              {isBn ? sample.durationLabelBn : sample.durationLabel}
            </span>
          </div>

          {mode === 'split' ? (
            <div className="grid grid-cols-1 divide-y divide-slate-200 dark:divide-slate-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              <div className="p-6 sm:p-7">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h4 className="font-display text-[15px] font-bold text-[#0b1f3a] dark:text-slate-100">
                    {copy.txQaModeRaw}
                  </h4>
                  <span className="inline-flex items-center gap-1.5 rounded bg-amber-100 px-2.5 py-1 text-[11.5px] font-semibold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {copy.txQaRawBadge}
                  </span>
                </div>
                <div className="space-y-4">
                  {sample.turns.map((turn) => (
                    <div
                      key={`${turn.id}-raw`}
                      className="rounded-md border border-slate-200 bg-[#f8fafc] p-4 dark:border-slate-700/80 dark:bg-[#07111f]"
                    >
                      <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[12px]">
                        <span className="font-mono font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                          {turn.timestampRaw}
                        </span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {turn.speakerRaw}
                        </span>
                      </div>
                      <p className="text-[14.5px] leading-[1.68] text-slate-600 dark:text-slate-300">
                        {turn.textRaw}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50/30 p-6 dark:bg-blue-950/15 sm:p-7">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h4 className="font-display text-[15px] font-bold text-[#0b1f3a] dark:text-slate-100">
                    {copy.txQaModeAudited}
                  </h4>
                  <span className="inline-flex items-center gap-1.5 rounded bg-emerald-100 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {copy.txQaAuditedBadge}
                  </span>
                </div>
                <div className="space-y-4">
                  {sample.turns.map((turn) => (
                    <div
                      key={`${turn.id}-aud`}
                      className="rounded-md border border-[#1d4ed8]/25 bg-white p-4 dark:border-blue-500/30 dark:bg-[#07111f]"
                    >
                      <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[12px]">
                        <span className="font-mono font-semibold text-[#1d4ed8] tabular-nums dark:text-blue-400">
                          {turn.timestampAudited}
                        </span>
                        <span className="font-semibold text-[#0b1f3a] dark:text-slate-100">
                          {turn.speakerAudited}
                        </span>
                      </div>
                      <p className="text-[14.5px] leading-[1.72] text-slate-800 dark:text-slate-100">
                        {renderHighlightedTags(turn.textAudited)}
                      </p>
                      <p className="mt-2.5 border-t border-slate-100 pt-2 text-[12.5px] leading-snug text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <strong className="font-semibold text-[#1d4ed8] dark:text-blue-400">
                          {copy.txQaFixesLabel}:
                        </strong>{' '}
                        {(isBn ? turn.qaIssuesBn : turn.qaIssues).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : mode === 'raw' ? (
            <div className="p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h4 className="font-display text-[16px] font-bold text-[#0b1f3a] dark:text-slate-100">
                  {copy.txQaModeRaw}
                </h4>
                <span className="inline-flex items-center gap-1.5 rounded bg-amber-100 px-2.5 py-1 text-[11.5px] font-semibold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {copy.txQaRawBadge}
                </span>
              </div>
              <div className="space-y-3.5">
                {sample.turns.map((turn) => (
                  <div
                    key={`${turn.id}-single-raw`}
                    className="rounded-md border border-slate-200 bg-[#f8fafc] p-4 dark:border-slate-700/80 dark:bg-[#07111f]"
                  >
                    <div className="mb-1.5 flex flex-wrap items-center gap-2.5 text-[12.5px]">
                      <span className="font-mono font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                        {turn.timestampRaw}
                      </span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {turn.speakerRaw}
                      </span>
                    </div>
                    <p className="text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
                      {turn.textRaw}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-blue-50/25 p-6 dark:bg-blue-950/15 sm:p-8">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h4 className="font-display text-[16px] font-bold text-[#0b1f3a] dark:text-slate-100">
                  {copy.txQaModeAudited}
                </h4>
                <span className="inline-flex items-center gap-1.5 rounded bg-emerald-100 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {copy.txQaAuditedBadge}
                </span>
              </div>
              <div className="space-y-3.5">
                {sample.turns.map((turn) => (
                  <div
                    key={`${turn.id}-single-aud`}
                    className="rounded-md border border-[#1d4ed8]/25 bg-white p-4 dark:border-blue-500/30 dark:bg-[#07111f]"
                  >
                    <div className="mb-1.5 flex flex-wrap items-center gap-2.5 text-[12.5px]">
                      <span className="font-mono font-semibold text-[#1d4ed8] tabular-nums dark:text-blue-400">
                        {turn.timestampAudited}
                      </span>
                      <span className="font-semibold text-[#0b1f3a] dark:text-slate-100">
                        {turn.speakerAudited}
                      </span>
                    </div>
                    <p className="text-[15px] leading-[1.75] text-slate-800 dark:text-slate-100">
                      {renderHighlightedTags(turn.textAudited)}
                    </p>
                    <p className="mt-2.5 border-t border-slate-100 pt-2 text-[12.5px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <strong className="font-semibold text-[#1d4ed8] dark:text-blue-400">
                        {copy.txQaFixesLabel}:
                      </strong>{' '}
                      {(isBn ? turn.qaIssuesBn : turn.qaIssues).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-slate-200 bg-[#fafbfd] px-6 py-5 dark:border-slate-800 dark:bg-[#0f223d] sm:px-8">
            <h4 className="mb-3 text-[12.5px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
              {copy.txQaChecklistTitle}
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
