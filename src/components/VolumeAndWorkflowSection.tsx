import { useState } from 'react';
import { Check, Clock } from 'lucide-react';
import {
  AUDIO_HOURS_AUDITED,
  PORTFOLIO_PROFILE,
  QA_WORKFLOW_STEPS,
  TASK_VOLUME_BREAKDOWN,
  UI_COPY,
  getBarPercentage,
  getTaskVolumeTotal,
  getWorkflowStepById,
  type Locale,
} from '../data/portfolioData';

interface VolumeAndWorkflowSectionProps {
  lang: Locale;
}

export function VolumeAndWorkflowSection({
  lang,
}: VolumeAndWorkflowSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const [activeStepId, setActiveStepId] = useState(QA_WORKFLOW_STEPS[0].id);
  const activeStep = getWorkflowStepById(QA_WORKFLOW_STEPS, activeStepId);

  const totalTasks = getTaskVolumeTotal(TASK_VOLUME_BREAKDOWN);
  const maxCount = Math.max(...TASK_VOLUME_BREAKDOWN.map((item) => item.count));

  return (
    <>
      {/* DOCUMENTED TASK VOLUME BREAKDOWN */}
      <section
        id="volume"
        className="border-b border-slate-200 bg-[#f6f8fb] py-20 transition-colors dark:border-slate-800 dark:bg-[#0c1a2e] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[66ch]">
              <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
                {copy.volumeKicker}
              </p>
              <h2 className="mb-3 font-display text-3xl font-bold leading-[1.22] tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
                {copy.volumeTitle}
              </h2>
              <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
                {copy.volumeLead}
              </p>
            </div>

            <div className="shrink-0 lg:text-right">
              <strong className="font-mono block text-3xl font-bold tracking-tight text-[#0b1f3a] tabular-nums dark:text-white sm:text-[34px]">
                {totalTasks.toLocaleString('en-US')}
              </strong>
              <span className="mt-1 block text-[13.5px] font-medium text-slate-500 dark:text-slate-400">
                {copy.totalTasksLabel}
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#07111f]">
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {TASK_VOLUME_BREAKDOWN.map((item) => {
                const pct = getBarPercentage(item.count, maxCount);
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-3 px-6 py-5 transition-colors hover:bg-[#fafbfd] dark:hover:bg-[#0c1a2e]/70 sm:px-8 md:grid-cols-[310px_1fr_88px] md:items-center md:gap-6"
                  >
                    <div>
                      <p className="text-[15.5px] font-bold text-[#0b1f3a] dark:text-slate-100">
                        {isBn ? item.labelBn : item.label}
                      </p>
                      <p className="mt-0.5 text-[13px] text-slate-500 dark:text-slate-400">
                        {isBn ? item.sourceBn : item.source}
                      </p>
                      {item.note && (
                        <p className="mt-0.5 text-[12.5px] font-semibold text-[#166534] dark:text-emerald-400">
                          {isBn ? item.noteBn : item.note}
                        </p>
                      )}
                    </div>

                    <div
                      className="h-3 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800"
                      role="progressbar"
                      aria-valuenow={item.count}
                      aria-valuemin={0}
                      aria-valuemax={maxCount}
                      aria-label={isBn ? item.labelBn : item.label}
                    >
                      <div
                        className="h-full rounded-sm bg-[#1d4ed8] transition-all duration-300 dark:bg-blue-500"
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>

                    <span className="font-mono text-[16px] font-bold text-[#0b1f3a] tabular-nums dark:text-slate-100 md:text-right">
                      {item.count.toLocaleString('en-US')}
                    </span>
                  </div>
                );
              })}

              {/* Separate hours unit row — avoids mixing hours with item counts */}
              <div className="flex flex-col justify-between gap-3 bg-[#fafbfd] px-6 py-5 dark:bg-[#0f223d] sm:flex-row sm:items-center sm:px-8">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[15.5px] font-bold text-[#0b1f3a] dark:text-slate-100">
                      {isBn
                        ? AUDIO_HOURS_AUDITED.labelBn
                        : AUDIO_HOURS_AUDITED.label}
                    </p>
                    <p className="prose-justify mt-0.5 text-[13px] text-slate-500 dark:text-slate-400">
                      {isBn
                        ? AUDIO_HOURS_AUDITED.sourceBn
                        : AUDIO_HOURS_AUDITED.source}
                      <span className="mx-1.5 text-slate-300 dark:text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span>
                        {isBn
                          ? AUDIO_HOURS_AUDITED.noteBn
                          : AUDIO_HOURS_AUDITED.note}
                      </span>
                    </p>
                  </div>
                </div>
                <span className="font-mono shrink-0 text-[18px] font-bold text-[#1d4ed8] tabular-nums dark:text-blue-400 sm:text-right">
                  {AUDIO_HOURS_AUDITED.hours} {isBn ? 'ঘণ্টা' : 'hrs'}
                </span>
              </div>
            </div>
          </div>

          <p className="prose-justify mt-5 text-[14px] leading-[1.68] text-slate-500 dark:text-slate-400">
            <strong className="font-semibold text-[#0b1f3a] dark:text-slate-200">
              {copy.projectMetricsPrefix}
            </strong>{' '}
            {PORTFOLIO_PROFILE.projectMetricsNote}
          </p>
        </div>
      </section>

      {/* EVALUATION & QA METHODOLOGY — 4-Step Interactive Process */}
      <section
        id="methodology"
        className="border-b border-slate-200 bg-white py-20 transition-colors dark:border-slate-800 dark:bg-[#07111f] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-10 lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.workflowKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold leading-[1.22] tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.workflowTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.workflowLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.workflowKicker}
            className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {QA_WORKFLOW_STEPS.map((step) => {
              const selected = step.id === activeStep.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveStepId(step.id)}
                  className={`flex cursor-pointer flex-col items-start rounded-lg border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] ${
                    selected
                      ? 'border-[#0b1f3a] bg-[#0b1f3a] text-white dark:border-blue-600 dark:bg-blue-600'
                      : 'border-slate-200 bg-[#fafbfd] text-[#0b1f3a] hover:border-slate-300 dark:border-slate-800 dark:bg-[#0c1a2e] dark:text-slate-100 dark:hover:border-slate-600'
                  }`}
                >
                  <span
                    className={`font-mono mb-2 text-[12.5px] font-semibold tabular-nums ${
                      selected
                        ? 'text-blue-200 dark:text-blue-100'
                        : 'text-[#1d4ed8] dark:text-blue-400'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <span className="font-display text-[15.5px] font-bold leading-snug">
                    {isBn ? step.shortTitleBn : step.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <article
            role="tabpanel"
            aria-label={isBn ? activeStep.titleBn : activeStep.title}
            className="grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-[#fafbfd] dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0c1a2e] lg:grid-cols-[1.1fr_0.9fr] lg:divide-x lg:divide-y-0"
          >
            <div className="p-7 sm:p-9">
              <p className="font-mono mb-2 text-[13px] font-semibold text-[#1d4ed8] tabular-nums dark:text-blue-400">
                {activeStep.stepNumber}
              </p>
              <h3 className="mb-3 font-display text-2xl font-bold tracking-tight text-[#0b1f3a] dark:text-slate-100">
                {isBn ? activeStep.titleBn : activeStep.title}
              </h3>
              <p className="prose-justify text-[16px] leading-[1.75] text-slate-600 dark:text-slate-300">
                {isBn ? activeStep.summaryBn : activeStep.summary}
              </p>

              <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                <p className="mb-1 text-[12.5px] font-bold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                  {copy.workflowOutputLabel}
                </p>
                <p className="prose-justify text-[15.5px] font-semibold text-[#0b1f3a] dark:text-slate-100">
                  {isBn ? activeStep.outputBn : activeStep.output}
                </p>
              </div>
            </div>

            <div className="bg-white p-7 dark:bg-[#07111f] sm:p-9">
              <h4 className="mb-4 text-[13px] font-bold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                {copy.workflowChecksLabel}
              </h4>
              <ul className="space-y-3.5 text-[15.5px] leading-[1.68] text-slate-700 dark:text-slate-200">
                {(isBn ? activeStep.checksBn : activeStep.checks).map((check) => (
                  <li key={check} className="prose-justify flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#1d4ed8] dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1 prose-justify">{check}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
