import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  RLHF_SAMPLES,
  UI_COPY,
  getRlhfSampleById,
  getRlhfTotals,
  type Locale,
} from '../data/portfolioData';

interface RlhfShowcaseSectionProps {
  lang: Locale;
}

export function RlhfShowcaseSection({ lang }: RlhfShowcaseSectionProps) {
  const copy = UI_COPY[lang];
  const [selectedId, setSelectedId] = useState(RLHF_SAMPLES[0].id);
  const sample = getRlhfSampleById(RLHF_SAMPLES, selectedId);
  const { totalA, totalB, maxTotal } = getRlhfTotals(sample);
  const isBn = lang === 'bn';

  return (
    <section
      id="evaluation"
      className="border-b border-slate-200 bg-[#f6f8fb] py-20 transition-colors dark:border-slate-800 dark:bg-[#0c1a2e] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.sampleKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.sampleTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.sampleLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.sampleKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-[#07111f]"
          >
            {RLHF_SAMPLES.map((item) => {
              const selected = item.id === sample.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedId(item.id)}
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
          {/* Prompt & Criteria Header */}
          <div className="border-b border-slate-200 bg-[#fafbfd] p-6 dark:border-slate-800 dark:bg-[#0f223d] sm:p-8">
            <p className="mb-2 text-[13px] font-semibold text-slate-500 dark:text-slate-400">
              {isBn ? sample.categoryBn : sample.category}
            </p>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <h3 className="mb-2 text-[13px] font-bold tracking-[0.06em] text-[#1d4ed8] dark:text-blue-400">
                  {copy.samplePromptLabel}
                </h3>
                <p className="prose-justify text-[16px] font-medium leading-[1.7] text-[#0b1f3a] dark:text-slate-100">
                  {sample.prompt}
                </p>
              </div>
              <div>
                <h3 className="mb-2 text-[13px] font-bold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                  {copy.sampleCriteriaLabel}
                </h3>
                <ul className="space-y-1.5 text-[14.5px] leading-[1.6] text-slate-600 dark:text-slate-300">
                  {(isBn ? sample.criteriaBn : sample.criteria).map((c) => (
                    <li key={c} className="prose-justify flex items-start gap-2">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1 prose-justify">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Side-by-side Responses */}
          <div className="grid grid-cols-1 divide-y divide-slate-200 border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <div
              className={`p-6 sm:p-8 ${
                sample.preferred === 'A'
                  ? 'bg-blue-50/40 dark:bg-blue-950/20'
                  : ''
              }`}
            >
              <div className="mb-3 flex items-baseline justify-between gap-2">
                <h4 className="font-display text-[17px] font-bold text-[#0b1f3a] dark:text-slate-100">
                  Response A
                </h4>
                <span className="font-mono text-[13px] font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                  {sample.preferred === 'A'
                    ? `${isBn ? 'শ্রেয়' : 'Preferred'} · ${totalA}/${maxTotal}`
                    : `${totalA}/${maxTotal}`}
                </span>
              </div>
              <p className="prose-justify whitespace-pre-line text-[15.5px] leading-[1.78] text-slate-700 dark:text-slate-200">
                {sample.responseA}
              </p>
            </div>

            <div
              className={`p-6 sm:p-8 ${
                sample.preferred === 'B'
                  ? 'bg-blue-50/40 dark:bg-blue-950/20'
                  : ''
              }`}
            >
              <div className="mb-3 flex items-baseline justify-between gap-2">
                <h4 className="font-display text-[17px] font-bold text-[#0b1f3a] dark:text-slate-100">
                  Response B
                </h4>
                <span className="font-mono text-[13px] font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                  {sample.preferred === 'B'
                    ? `${isBn ? 'শ্রেয়' : 'Preferred'} · ${totalB}/${maxTotal}`
                    : `${totalB}/${maxTotal}`}
                </span>
              </div>
              <p className="prose-justify whitespace-pre-line text-[15.5px] leading-[1.78] text-slate-700 dark:text-slate-200">
                {sample.responseB}
              </p>
            </div>
          </div>

          {/* Rubric Scorecard + Rationale */}
          <div className="grid grid-cols-1 divide-y divide-slate-200 dark:divide-slate-800 lg:grid-cols-[0.95fr_1.05fr] lg:divide-x lg:divide-y-0">
            <div className="p-6 sm:p-8">
              <h4 className="mb-4 text-[13px] font-bold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                {copy.sampleScorecardLabel}
              </h4>
              <div className="overflow-x-auto rounded-md border border-slate-200 bg-white dark:border-slate-700/80 dark:bg-[#0c1a2e]/50">
                <table className="w-full min-w-[320px] table-fixed border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#f6f8fb] text-[11.5px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:border-slate-700/80 dark:bg-[#0f223d] dark:text-slate-400">
                      <th className="w-[56%] px-4 py-3 text-left">
                        {isBn ? 'মানদণ্ড' : 'Criterion'}
                      </th>
                      <th className="w-[22%] border-l border-slate-200/80 px-3 py-3 text-center font-mono tabular-nums dark:border-slate-700/70">
                        A
                      </th>
                      <th className="w-[22%] border-l border-slate-200/80 px-3 py-3 text-center font-mono tabular-nums dark:border-slate-700/70">
                        B
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                    {sample.scores.map((row) => {
                      const aWins = row.scoreA > row.scoreB;
                      const bWins = row.scoreB > row.scoreA;
                      return (
                        <tr
                          key={row.criterion}
                          className="transition-colors hover:bg-slate-50/70 dark:hover:bg-[#0f223d]/40"
                        >
                          <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">
                            {isBn ? row.criterionBn : row.criterion}
                          </td>
                          <td
                            className={`border-l border-slate-200/80 px-3 py-2.5 text-center dark:border-slate-700/70 ${
                              aWins ? 'bg-blue-50/55 dark:bg-blue-950/35' : ''
                            }`}
                          >
                            <div className="flex flex-col items-center gap-1.5">
                              <span
                                className={`font-mono text-[13.5px] tabular-nums ${
                                  aWins
                                    ? 'font-bold text-[#1d4ed8] dark:text-blue-300'
                                    : 'font-semibold text-slate-600 dark:text-slate-400'
                                }`}
                              >
                                {row.scoreA}/5
                              </span>
                              <span
                                className="block h-1 w-12 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
                                aria-hidden="true"
                              >
                                <span
                                  className={`block h-full rounded-full ${
                                    aWins
                                      ? 'bg-[#1d4ed8] dark:bg-blue-400'
                                      : 'bg-slate-400 dark:bg-slate-500'
                                  }`}
                                  style={{ width: `${(row.scoreA / 5) * 100}%` }}
                                />
                              </span>
                            </div>
                          </td>
                          <td
                            className={`border-l border-slate-200/80 px-3 py-2.5 text-center dark:border-slate-700/70 ${
                              bWins ? 'bg-blue-50/55 dark:bg-blue-950/35' : ''
                            }`}
                          >
                            <div className="flex flex-col items-center gap-1.5">
                              <span
                                className={`font-mono text-[13.5px] tabular-nums ${
                                  bWins
                                    ? 'font-bold text-[#1d4ed8] dark:text-blue-300'
                                    : 'font-semibold text-slate-600 dark:text-slate-400'
                                }`}
                              >
                                {row.scoreB}/5
                              </span>
                              <span
                                className="block h-1 w-12 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
                                aria-hidden="true"
                              >
                                <span
                                  className={`block h-full rounded-full ${
                                    bWins
                                      ? 'bg-[#1d4ed8] dark:bg-blue-400'
                                      : 'bg-slate-400 dark:bg-slate-500'
                                  }`}
                                  style={{ width: `${(row.scoreB / 5) * 100}%` }}
                                />
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-slate-300 bg-[#f6f8fb] font-bold text-[#0b1f3a] dark:border-slate-600 dark:bg-[#0f223d] dark:text-slate-100">
                      <td className="px-4 py-3">
                        {isBn ? 'মোট স্কোর' : 'Total'}
                      </td>
                      <td
                        className={`border-l border-slate-200/80 px-3 py-3 text-center font-mono tabular-nums dark:border-slate-700/70 ${
                          sample.preferred === 'A'
                            ? 'text-[#1d4ed8] dark:text-blue-300'
                            : ''
                        }`}
                      >
                        {totalA}/{maxTotal}
                      </td>
                      <td
                        className={`border-l border-slate-200/80 px-3 py-3 text-center font-mono tabular-nums dark:border-slate-700/70 ${
                          sample.preferred === 'B'
                            ? 'text-[#1d4ed8] dark:text-blue-300'
                            : ''
                        }`}
                      >
                        {totalB}/{maxTotal}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="mb-2 text-[13px] font-bold tracking-[0.06em] text-[#1d4ed8] dark:text-blue-400">
                {copy.samplePreferredPrefix} Response {sample.preferred}
              </p>
              <h4 className="mb-3 font-display text-[19px] font-bold text-[#0b1f3a] dark:text-slate-100">
                {copy.sampleRationaleLabel}
              </h4>
              <p className="prose-justify text-[15.5px] leading-[1.78] text-slate-600 dark:text-slate-300">
                {isBn ? sample.rationaleBn : sample.rationale}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
