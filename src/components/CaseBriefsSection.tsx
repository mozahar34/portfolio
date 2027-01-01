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
      className="border-b border-[#d5e6e8] bg-white py-20 transition-colors dark:border-[#1c4148] dark:bg-[#07171a] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[60ch]">
            <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.highlightsKicker}
            </p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.highlightsTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
              {copy.highlightsLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.highlightsKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-[6px] border border-[#d5e6e8] bg-[#f0f7f8] p-1 dark:border-[#1c4148] dark:bg-[#0b2125]"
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
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-[4px] px-3.5 py-2 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0e747a] ${
                    isSelected
                      ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                      : 'text-[#465b5f] hover:text-[#0c2226] dark:text-[#bdd2d4] dark:hover:text-white'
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
          className="overflow-hidden rounded-[8px] border border-[#d5e6e8] bg-white shadow-[0_18px_46px_-28px_rgba(12,34,38,0.18)] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#d5e6e8] bg-[#f4fafa] px-6 py-7 dark:border-[#1c4148] dark:bg-[#13343a] sm:px-8 lg:flex-row lg:items-start">
            <div className="max-w-[68ch]">
              <p className="mb-2 text-[13.5px] font-semibold text-[#61767a] dark:text-[#98b6b9]">
                <span>{active.organization}</span>
                <span className="mx-2 text-[#0e747a]/35 dark:text-[#3fb8bf]/40" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{active.period}</span>
              </p>
              <h3 className="mb-3 font-display text-[24px] font-bold tracking-tight text-[#0c2226] dark:text-[#f0f9f9]">
                {active.title}
              </h3>
              <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
                {active.summary}
              </p>
            </div>

            <div className="shrink-0 rounded-[6px] border border-[#0e747a]/20 bg-white px-5 py-3.5 lg:text-right dark:border-[#3fb8bf]/25 dark:bg-[#0b2125]">
              <span className="font-display block text-[22px] font-bold text-[#0e747a] tabular-nums dark:text-[#56cbd2]">
                {active.metric}
              </span>
              <span className="mt-0.5 block text-[11.5px] font-bold tracking-[0.06em] text-[#61767a] uppercase dark:text-[#98b6b9]">
                {copy.verifiedVolume}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#e2eeef] dark:divide-[#1c4148] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            <div className="p-7 sm:p-8">
              <h4 className="mb-3.5 text-[12px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                {copy.keyResponsibilities}
              </h4>
              <ul className="list-disc space-y-3 pl-5 text-[15px] leading-[1.72] text-[#465b5f] marker:text-[#0e747a] dark:text-[#bdd2d4] dark:marker:text-[#3fb8bf]">
                {active.scopePoints.map((point) => (
                  <li key={point} className="prose-justify">
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 sm:p-8">
              <h4 className="mb-3.5 text-[12px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                {copy.qualityBenchmarks}
              </h4>
              <ul className="space-y-3 text-[15px] leading-[1.7] text-[#465b5f] dark:text-[#bdd2d4]">
                {active.standards.map((std) => (
                  <li key={std} className="prose-justify flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#0e747a] dark:text-[#3fb8bf]"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1 prose-justify">{std}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#f9fcfc] p-7 dark:bg-[#0b2125]/60 sm:p-8">
              <h4 className="mb-3.5 text-[12px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                {copy.documentedOutcome}
              </h4>
              <p className="prose-justify text-[15.5px] font-semibold leading-[1.76] text-[#0c2226] dark:text-[#f0f9f9]">
                {active.outcome}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
