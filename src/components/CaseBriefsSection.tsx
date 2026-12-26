import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  UI_COPY,
  getProjectHighlightById,
  type Locale,
} from '../data/portfolioData';

interface CaseBriefsSectionProps {
  lang: Locale;
}

export function CaseBriefsSection({ lang }: CaseBriefsSectionProps) {
  const copy = UI_COPY[lang];
  const [selectedId, setSelectedId] = useState(
    PORTFOLIO_PROFILE.projectHighlights[0].id
  );
  const active = getProjectHighlightById(
    PORTFOLIO_PROFILE.projectHighlights,
    selectedId
  );

  return (
    <section
      id="highlights"
      className="border-b border-slate-200 bg-white py-20 transition-colors dark:border-slate-800 dark:bg-[#07111f] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[60ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.highlightsKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.highlightsTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.highlightsLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.highlightsKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-slate-200 bg-[#f6f8fb] p-1 dark:border-slate-700 dark:bg-[#0c1a2e]"
          >
            {PORTFOLIO_PROFILE.projectHighlights.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap shrink-0 rounded px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1d4ed8] ${
                    isSelected
                      ? 'bg-[#0b1f3a] text-white dark:bg-blue-600'
                      : 'text-slate-600 hover:text-[#0b1f3a] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <article
          role="tabpanel"
          aria-label={active.title}
          className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0c1a2e]"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-[#fafbfd] px-6 py-7 dark:border-slate-800 dark:bg-[#0f223d] sm:px-8 lg:flex-row lg:items-start">
            <div className="max-w-[68ch]">
              <p className="mb-2 text-[13.5px] font-semibold text-slate-500 dark:text-slate-400">
                <span>{active.organization}</span>
                <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{active.period}</span>
              </p>
              <h3 className="mb-3 font-display text-2xl font-bold tracking-tight text-[#0b1f3a] dark:text-slate-100">
                {active.title}
              </h3>
              <p className="prose-justify text-[16px] leading-[1.75] text-slate-600 dark:text-slate-300">
                {active.summary}
              </p>
            </div>

            <div className="shrink-0 lg:text-right">
              <span className="font-mono block text-xl font-semibold text-[#1d4ed8] tabular-nums dark:text-blue-400">
                {active.metric}
              </span>
              <span className="mt-1 block text-[13px] font-medium text-slate-500 dark:text-slate-400">
                {copy.verifiedVolume}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-slate-200 dark:divide-slate-800 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            <div className="p-7 sm:p-8">
              <h4 className="mb-3.5 text-[13px] font-bold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                {copy.keyResponsibilities}
              </h4>
              <ul className="list-disc space-y-3 pl-5 text-[15.5px] leading-[1.72] text-slate-700 marker:text-[#1d4ed8] dark:text-slate-300 dark:marker:text-blue-400">
                {active.scopePoints.map((point) => (
                  <li key={point} className="prose-justify">
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 sm:p-8">
              <h4 className="mb-3.5 text-[13px] font-bold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                {copy.qualityBenchmarks}
              </h4>
              <ul className="space-y-3 text-[15.5px] leading-[1.7] text-slate-700 dark:text-slate-300">
                {active.standards.map((std) => (
                  <li key={std} className="prose-justify flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1 prose-justify">{std}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 sm:p-8">
              <h4 className="mb-3.5 text-[13px] font-bold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                {copy.documentedOutcome}
              </h4>
              <p className="prose-justify text-[16px] font-medium leading-[1.75] text-[#0b1f3a] dark:text-slate-100">
                {active.outcome}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
