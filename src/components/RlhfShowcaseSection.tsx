import { useState } from 'react';
import { Check, CheckCircle2, ClipboardCheck, Scale } from 'lucide-react';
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
  const scoreDelta = Math.abs(totalA - totalB);
  const winnerTotal = sample.preferred === 'A' ? totalA : totalB;
  const runnerTotal = sample.preferred === 'A' ? totalB : totalA;

  return (
    <section
      id="evaluation"
      className="border-b border-[#d5e6e8] bg-white py-20 transition-colors dark:border-[#1c4148] dark:bg-[#07171a] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="lg:max-w-[66ch]">
            <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.sampleKicker}
            </p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.sampleTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
              {copy.sampleLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.sampleKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-[6px] border border-[#d5e6e8] bg-[#f0f7f8] p-1 dark:border-[#1c4148] dark:bg-[#0b2125]"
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
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-[4px] px-3.5 py-2 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0e747a] ${
                    selected
                      ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                      : 'text-[#465b5f] hover:text-[#0c2226] dark:text-[#bdd2d4] dark:hover:text-white'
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
          className="overflow-hidden rounded-[10px] border border-[#cfe3e5] bg-white shadow-[0_24px_60px_-32px_rgba(12,34,38,0.22)] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none"
        >
          {/* Realistic RLHF Studio Console Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0c2b2f] px-5 py-3 text-white sm:px-7">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#4dd0d7]/80" />
              </span>
              <span className="flex items-center gap-2 font-mono text-[12px] font-medium text-[#d4f0f1]">
                <Scale className="h-3.5 w-3.5 text-[#56cbd2]" aria-hidden="true" />
                <span>{isBn ? sample.categoryBn : sample.category}</span>
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11.5px] text-[#b4e3e5] tabular-nums">
              <span>{sample.scores.length} {isBn ? 'মানদণ্ড' : 'criteria'}</span>
              <span className="text-white/25" aria-hidden="true">|</span>
              <span className="font-semibold text-white">
                {copy.samplePreferredPrefix} {sample.preferred} (+{scoreDelta})
              </span>
            </div>
          </div>

          {/* Prompt & Criteria Briefing */}
          <div className="border-b border-[#d5e6e8] bg-[#f4fafa] p-6 dark:border-[#1c4148] dark:bg-[#13343a] sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.22fr_0.78fr]">
              <div>
                <h3 className="mb-2 flex items-center gap-2 font-mono text-[11.5px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#56cbd2]">
                  <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.samplePromptLabel}</span>
                </h3>
                <div className="rounded-[6px] border border-[#d5e6e8] bg-white px-5 py-4 dark:border-[#1c4148] dark:bg-[#0b2125]">
                  <p className="prose-justify text-[15.5px] font-semibold leading-[1.7] text-[#0c2226] dark:text-[#f0f9f9]">
                    {sample.prompt}
                  </p>
                </div>
              </div>
              <div>
                <h3 className="mb-2 font-mono text-[11.5px] font-bold tracking-[0.08em] text-[#61767a] uppercase dark:text-[#98b6b9]">
                  {copy.sampleCriteriaLabel}
                </h3>
                <ul className="space-y-2 text-[14px] leading-[1.6] text-[#465b5f] dark:text-[#bdd2d4]">
                  {(isBn ? sample.criteriaBn : sample.criteria).map((c) => (
                    <li key={c} className="prose-justify flex items-start gap-2">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#0e747a] dark:text-[#3fb8bf]"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1 prose-justify">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Side-by-side Model Response Reader Panes */}
          <div className="grid grid-cols-1 divide-y divide-[#d5e6e8] border-b border-[#d5e6e8] dark:divide-[#1c4148] dark:border-[#1c4148] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {([
              { id: 'A' as const, text: sample.responseA, total: totalA },
              { id: 'B' as const, text: sample.responseB, total: totalB },
            ]).map((resp) => {
              const isWinner = sample.preferred === resp.id;
              return (
                <div
                  key={resp.id}
                  className={`flex flex-col p-6 sm:p-8 ${
                    isWinner
                      ? 'bg-[#f1f9f9] dark:bg-[#113339]'
                      : 'bg-white dark:bg-[#0f2a2f]'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#d5e6e8]/80 pb-3 dark:border-[#1c4148]">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-[4px] font-mono text-[12px] font-bold ${
                          isWinner
                            ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                            : 'bg-[#e6f1f2] text-[#465b5f] dark:bg-[#183a40] dark:text-[#98b6b9]'
                        }`}
                      >
                        {resp.id}
                      </span>
                      <h4 className="font-display text-[19px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                        Response {resp.id}
                      </h4>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 font-mono text-[12px] font-bold tabular-nums ${
                        isWinner
                          ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                          : 'border border-[#d5e6e8] bg-[#f7fbfb] text-[#61767a] dark:border-[#1c4148] dark:bg-[#0b2125] dark:text-[#98b6b9]'
                      }`}
                    >
                      {isWinner && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {isWinner
                          ? `${isBn ? 'শ্রেয়' : 'Preferred'} · ${resp.total}/${maxTotal}`
                          : `${resp.total}/${maxTotal}`}
                      </span>
                    </span>
                  </div>
                  <div className="flex-1 rounded-[6px] border border-[#dcebed] bg-white p-5 dark:border-[#1c4148] dark:bg-[#0b2125]">
                    <p className="prose-justify whitespace-pre-line text-[15px] leading-[1.78] text-[#2f4549] dark:text-[#d5e7e8]">
                      {resp.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Rubric Scorecard + Rationale Verdict */}
          <div className="grid grid-cols-1 divide-y divide-[#d5e6e8] dark:divide-[#1c4148] lg:grid-cols-[1.02fr_0.98fr] lg:divide-x lg:divide-y-0">
            <div className="p-6 sm:p-8">
              <h4 className="mb-4 font-mono text-[11.5px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                {copy.sampleScorecardLabel}
              </h4>
              <div className="overflow-x-auto rounded-[6px] border border-[#d5e6e8] bg-white dark:border-[#1c4148] dark:bg-[#0b2125]">
                <table className="w-full min-w-[340px] table-fixed border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-[#d5e6e8] bg-[#f0f7f8] text-[11px] font-bold tracking-[0.08em] text-[#61767a] uppercase dark:border-[#1c4148] dark:bg-[#13343a] dark:text-[#98b6b9]">
                      <th className="w-[52%] px-4 py-3 text-left">
                        {isBn ? 'মানদণ্ড' : 'Criterion'}
                      </th>
                      <th className="w-[24%] border-l border-[#dcebed] px-3 py-3 text-center font-mono tabular-nums dark:border-[#1c4148]">
                        A
                      </th>
                      <th className="w-[24%] border-l border-[#dcebed] px-3 py-3 text-center font-mono tabular-nums dark:border-[#1c4148]">
                        B
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e4f0f1] dark:divide-[#1c4148]">
                    {sample.scores.map((row) => {
                      const aWins = row.scoreA > row.scoreB;
                      const bWins = row.scoreB > row.scoreA;
                      return (
                        <tr
                          key={row.criterion}
                          className="transition-colors hover:bg-[#f4fafa] dark:hover:bg-[#13343a]/40"
                        >
                          <td className="px-4 py-3 font-medium text-[#0c2226] dark:text-[#e3f2f3]">
                            {isBn ? row.criterionBn : row.criterion}
                          </td>
                          <td
                            className={`border-l border-[#e4f0f1] px-3 py-2.5 text-center dark:border-[#1c4148] ${
                              aWins ? 'bg-[#e9f5f5] dark:bg-[#11373e]' : ''
                            }`}
                          >
                            <div className="flex flex-col items-center gap-1.5">
                              <span
                                className={`font-mono text-[13px] tabular-nums ${
                                  aWins
                                    ? 'font-bold text-[#0e747a] dark:text-[#56cbd2]'
                                    : 'font-semibold text-[#61767a] dark:text-[#98b6b9]'
                                }`}
                              >
                                {row.scoreA}/5
                              </span>
                              <span
                                className="block h-1.5 w-14 overflow-hidden rounded-full bg-[#d8e8ea] dark:bg-[#1a3e44]"
                                aria-hidden="true"
                              >
                                <span
                                  className={`block h-full rounded-full ${
                                    aWins
                                      ? 'bg-[#0e747a] dark:bg-[#3fb8bf]'
                                      : 'bg-[#90aeb2] dark:bg-[#496c72]'
                                  }`}
                                  style={{ width: `${(row.scoreA / 5) * 100}%` }}
                                />
                              </span>
                            </div>
                          </td>
                          <td
                            className={`border-l border-[#e4f0f1] px-3 py-2.5 text-center dark:border-[#1c4148] ${
                              bWins ? 'bg-[#e9f5f5] dark:bg-[#11373e]' : ''
                            }`}
                          >
                            <div className="flex flex-col items-center gap-1.5">
                              <span
                                className={`font-mono text-[13px] tabular-nums ${
                                  bWins
                                    ? 'font-bold text-[#0e747a] dark:text-[#56cbd2]'
                                    : 'font-semibold text-[#61767a] dark:text-[#98b6b9]'
                                }`}
                              >
                                {row.scoreB}/5
                              </span>
                              <span
                                className="block h-1.5 w-14 overflow-hidden rounded-full bg-[#d8e8ea] dark:bg-[#1a3e44]"
                                aria-hidden="true"
                              >
                                <span
                                  className={`block h-full rounded-full ${
                                    bWins
                                      ? 'bg-[#0e747a] dark:bg-[#3fb8bf]'
                                      : 'bg-[#90aeb2] dark:bg-[#496c72]'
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
                    <tr className="border-t-2 border-[#c2dcde] bg-[#f0f7f8] font-bold text-[#0c2226] dark:border-[#25545c] dark:bg-[#13343a] dark:text-[#f0f9f9]">
                      <td className="px-4 py-3">
                        {isBn ? 'মোট স্কোর' : 'Total'}
                      </td>
                      <td
                        className={`border-l border-[#dcebed] px-3 py-3 text-center font-mono tabular-nums dark:border-[#1c4148] ${
                          sample.preferred === 'A'
                            ? 'text-[#0e747a] dark:text-[#56cbd2]'
                            : ''
                        }`}
                      >
                        {totalA}/{maxTotal}
                      </td>
                      <td
                        className={`border-l border-[#dcebed] px-3 py-3 text-center font-mono tabular-nums dark:border-[#1c4148] ${
                          sample.preferred === 'B'
                            ? 'text-[#0e747a] dark:text-[#56cbd2]'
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

            <div className="flex flex-col justify-between bg-[#f9fcfc] p-6 dark:bg-[#0b2125]/70 sm:p-8">
              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11.5px] font-bold tracking-[0.07em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.samplePreferredPrefix} Response {sample.preferred}</span>
                </p>
                <h4 className="mb-3 font-display text-[22px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                  {copy.sampleRationaleLabel}
                </h4>
                <p className="prose-justify text-[15px] leading-[1.8] text-[#465b5f] dark:text-[#bdd2d4]">
                  {isBn ? sample.rationaleBn : sample.rationale}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[6px] border border-[#cde3e5] bg-white px-4 py-3 font-mono text-[12px] text-[#465b5f] tabular-nums dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:text-[#bdd2d4]">
                <span>
                  {isBn ? 'বিজয়ী' : 'Winning'}: <strong className="text-[#0e747a] dark:text-[#56cbd2]">Response {sample.preferred} ({winnerTotal}/{maxTotal})</strong>
                </span>
                <span>
                  vs. {runnerTotal}/{maxTotal} (+{scoreDelta})
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
