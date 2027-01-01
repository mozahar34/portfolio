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
import { LoopSquiggle } from './ReferenceMotifs';

interface VolumeAndWorkflowSectionProps {
  lang: Locale;
}

const VERIFIED_ACCURACY_RINGS = [
  { id: 'telus', short: 'TELUS', label: 'SMS QA · 2,500', value: 95 },
  { id: 'rws', short: 'RWS', label: 'Bengali · 3,078', value: 91 },
  { id: 'appen', short: 'Appen', label: 'Audio QA · 50 hrs', value: 90 },
  { id: 'outlier', short: 'Outlier', label: 'RLHF · 1,500', value: 84 },
  { id: 'oneforma', short: 'OneForma', label: 'Safety · Aug 2026', value: 100 },
  { id: 'docs', short: '9,478', label: 'Documented tasks', value: 100 },
];

export function VolumeAndWorkflowSection({
  lang,
}: VolumeAndWorkflowSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const [activeStepId, setActiveStepId] = useState(QA_WORKFLOW_STEPS[0].id);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const activeStep = getWorkflowStepById(QA_WORKFLOW_STEPS, activeStepId);

  const portraitSrc = `${import.meta.env.BASE_URL}${PORTFOLIO_PROFILE.portraitPrimarySrc.replace(/^\.\//, '')}?v=2`;

  const totalTasks = getTaskVolumeTotal(TASK_VOLUME_BREAKDOWN);
  const maxCount = Math.max(...TASK_VOLUME_BREAKDOWN.map((item) => item.count));
  const ringRadius = 42;
  const ringCirc = 2 * Math.PI * ringRadius;

  return (
    <>
      {/* DEVELOP SKILLS / DOCUMENTED TASK VOLUME — Exact reference 3x2 circular progress rings left + circular portrait right */}
      <section
        id="volume"
        className="relative overflow-hidden border-b border-[#dbecef] bg-white py-20 transition-colors dark:border-[#1c4148] dark:bg-[#07171a] lg:py-24"
      >
        <LoopSquiggle className="absolute top-12 left-6 hidden h-12 w-12 lg:block xl:left-12" />

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div>
              <p className="kicker-dash mb-3">{copy.volumeKicker}</p>
              <h2 className="ref-h2 mb-4 text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-balance sm:text-[42px]">
                {copy.volumeTitle}
              </h2>
              <p className="prose-justify mb-8 max-w-[58ch] text-[15px] leading-[1.78] text-[#52696d] dark:text-[#bdd2d4] sm:text-[15.5px]">
                {copy.volumeLead}
              </p>

              {/* Signature 3x2 circular teal progress rings matching reference "Develop Skills" */}
              <div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3">
                {VERIFIED_ACCURACY_RINGS.map((ring) => {
                  const offset = ringCirc * (1 - ring.value / 100);
                  return (
                    <div
                      key={ring.id}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="relative flex h-[118px] w-[118px] items-center justify-center rounded-full bg-white shadow-[0_14px_34px_-22px_rgba(14,116,122,0.3)] dark:bg-[#0f2a2f] dark:shadow-none">
                        <svg
                          viewBox="0 0 100 100"
                          className="h-full w-full -rotate-90"
                          aria-hidden="true"
                        >
                          <circle
                            cx="50"
                            cy="50"
                            r={ringRadius}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4.5"
                            className="text-[#dcecef] dark:text-[#1a3e44]"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r={ringRadius}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                            strokeDasharray={ringCirc}
                            strokeDashoffset={offset}
                            className="text-[#0e747a] transition-all duration-500 dark:text-[#3fb8bf]"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center px-3">
                          <span className="font-sans text-[14.5px] font-bold leading-tight text-[#0c2226] dark:text-[#f0f9f9]">
                            {ring.short}
                          </span>
                          <span className="font-mono mt-0.5 text-[11.5px] font-semibold text-[#0e747a] tabular-nums dark:text-[#56cbd2]">
                            {ring.id === 'docs' ? '100%' : `${ring.value}%`}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 font-mono text-[11.5px] font-medium text-[#52696d] tabular-nums dark:text-[#98b6b9]">
                        {ring.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Circular icy-teal portrait framing + floating total readout */}
            <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center sm:max-w-[420px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full border-[20px] border-[#e7f3f4] dark:border-[#12383e]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-br from-[#c9e5e7] via-[#e4f2f3] to-[#f4fafa] dark:from-[#123c43] dark:via-[#0d2a2f] dark:to-[#091c20]"
              />
              <div className="relative z-10 aspect-square w-[84%] overflow-hidden rounded-full border-[6px] border-white bg-[#e4f2f3] shadow-[0_24px_56px_-26px_rgba(12,34,38,0.28)] dark:border-[#1c4148] dark:bg-[#0b2125]">
                {portraitFailed ? (
                  <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#0c2b2f] to-[#0e747a] text-white">
                    <strong className="font-display text-4xl font-bold">
                      {totalTasks.toLocaleString('en-US')}
                    </strong>
                  </div>
                ) : (
                  <img
                    src={portraitSrc}
                    alt={`${PORTFOLIO_PROFILE.name} — Verified Metrics`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>

              <div className="ref-card-shadow absolute -bottom-3 right-2 z-20 rounded-[6px] border border-white bg-white px-5 py-3 text-right dark:border-[#1c4148] dark:bg-[#0f2a2f]">
                <strong className="font-display block text-[26px] font-bold leading-none text-[#0c2226] tabular-nums dark:text-[#f0f9f9]">
                  {totalTasks.toLocaleString('en-US')}
                </strong>
                <span className="mt-1 block text-[10.5px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                  {copy.totalTasksLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Documented item breakdown bars */}
          <div className="mt-14 overflow-hidden rounded-[8px] border border-[#d5e6e8] bg-white shadow-[0_18px_46px_-28px_rgba(12,34,38,0.16)] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none">
            <div className="divide-y divide-[#e4f0f1] dark:divide-[#1c4148]">
              {TASK_VOLUME_BREAKDOWN.map((item) => {
                const pct = getBarPercentage(item.count, maxCount);
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-3 px-6 py-4.5 transition-colors hover:bg-[#f4fafa] dark:hover:bg-[#13343a]/60 sm:px-8 md:grid-cols-[310px_1fr_88px] md:items-center md:gap-6"
                  >
                    <div>
                      <p className="text-[15px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                        {isBn ? item.labelBn : item.label}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#61767a] dark:text-[#98b6b9]">
                        {isBn ? item.sourceBn : item.source}
                      </p>
                      {item.note && (
                        <p className="mt-0.5 text-[12px] font-semibold text-[#0e747a] dark:text-[#4dd0d7]">
                          {isBn ? item.noteBn : item.note}
                        </p>
                      )}
                    </div>

                    <div
                      className="h-2.5 w-full overflow-hidden rounded-full bg-[#e4f1f2] dark:bg-[#183a40]"
                      role="progressbar"
                      aria-valuenow={item.count}
                      aria-valuemin={0}
                      aria-valuemax={maxCount}
                      aria-label={isBn ? item.labelBn : item.label}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0e747a] to-[#27999f] transition-all duration-300 dark:from-[#1f98a0] dark:to-[#4dd0d7]"
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>

                    <span className="font-mono text-[15.5px] font-bold text-[#0c2226] tabular-nums dark:text-[#f0f9f9] md:text-right">
                      {item.count.toLocaleString('en-US')}
                    </span>
                  </div>
                );
              })}

              {/* Separate hours unit row */}
              <div className="flex flex-col justify-between gap-3 bg-[#f2f9f9] px-6 py-4.5 dark:bg-[#13343a] sm:flex-row sm:items-center sm:px-8">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0e747a] dark:text-[#3fb8bf]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[15px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                      {isBn
                        ? AUDIO_HOURS_AUDITED.labelBn
                        : AUDIO_HOURS_AUDITED.label}
                    </p>
                    <p className="prose-justify mt-0.5 text-[12.5px] text-[#61767a] dark:text-[#98b6b9]">
                      {isBn
                        ? AUDIO_HOURS_AUDITED.sourceBn
                        : AUDIO_HOURS_AUDITED.source}
                      <span
                        className="mx-1.5 text-[#0e747a]/35 dark:text-[#3fb8bf]/40"
                        aria-hidden="true"
                      >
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
                <span className="font-mono shrink-0 text-[17px] font-bold text-[#0e747a] tabular-nums dark:text-[#56cbd2] sm:text-right">
                  {AUDIO_HOURS_AUDITED.hours} {isBn ? 'ঘণ্টা' : 'hrs'}
                </span>
              </div>
            </div>
          </div>

          <p className="prose-justify mt-5 text-[13.5px] leading-[1.68] text-[#61767a] dark:text-[#98b6b9]">
            <strong className="font-semibold text-[#0c2226] dark:text-[#e3f2f3]">
              {copy.projectMetricsPrefix}
            </strong>{' '}
            {PORTFOLIO_PROFILE.projectMetricsNote}
          </p>
        </div>
      </section>

      {/* EVALUATION & QA METHODOLOGY — 4-Step Interactive Process */}
      <section
        id="methodology"
        className="band-icy-wash border-b border-[#dbecef] py-20 transition-colors dark:border-[#1c4148] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-10 lg:max-w-[66ch]">
            <p className="kicker-dash mb-3">{copy.workflowKicker}</p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.workflowTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#52696d] dark:text-[#bdd2d4]">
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
                  className={`flex cursor-pointer flex-col items-start rounded-[6px] border p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a] ${
                    selected
                      ? 'border-[#0e747a] bg-[#0e747a] text-white shadow-[0_14px_30px_-16px_rgba(14,116,122,0.55)] dark:border-[#23a3aa] dark:bg-[#198f96]'
                      : 'border-white bg-white text-[#0c2226] hover:border-[#0e747a]/45 dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:text-[#e3f2f3] dark:hover:border-[#3fb8bf]/50'
                  }`}
                >
                  <span
                    className={`font-mono mb-2 text-[12px] font-bold tabular-nums ${
                      selected
                        ? 'text-[#d5f4f5]'
                        : 'text-[#0e747a] dark:text-[#4cc7ce]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <span className="font-display text-[17px] font-bold leading-snug">
                    {isBn ? step.shortTitleBn : step.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <article
            role="tabpanel"
            aria-label={isBn ? activeStep.titleBn : activeStep.title}
            className="ref-card-shadow grid grid-cols-1 divide-y divide-[#dbecef] overflow-hidden rounded-[8px] border border-white bg-white dark:divide-[#1c4148] dark:border-[#1c4148] dark:bg-[#0f2a2f] lg:grid-cols-[1.1fr_0.9fr] lg:divide-x lg:divide-y-0"
          >
            <div className="p-7 sm:p-9">
              <p className="font-mono mb-2 text-[12.5px] font-bold text-[#0e747a] tabular-nums dark:text-[#4cc7ce]">
                {activeStep.stepNumber}
              </p>
              <h3 className="mb-3 font-display text-[24px] font-bold tracking-tight text-[#0e747a] dark:text-[#4dd0d7]">
                {isBn ? activeStep.titleBn : activeStep.title}
              </h3>
              <p className="prose-justify text-[15.5px] leading-[1.78] text-[#52696d] dark:text-[#bdd2d4]">
                {isBn ? activeStep.summaryBn : activeStep.summary}
              </p>

              <div className="mt-6 border-t border-[#e2eeef] pt-4 dark:border-[#1c4148]">
                <p className="mb-1 text-[11.5px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                  {copy.workflowOutputLabel}
                </p>
                <p className="prose-justify text-[15.5px] font-semibold text-[#0c2226] dark:text-[#f0f9f9]">
                  {isBn ? activeStep.outputBn : activeStep.output}
                </p>
              </div>
            </div>

            <div className="bg-[#f8fcfc] p-7 dark:bg-[#0b2125] sm:p-9">
              <h4 className="mb-4 text-[12px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                {copy.workflowChecksLabel}
              </h4>
              <ul className="space-y-3.5 text-[15px] leading-[1.68] text-[#52696d] dark:text-[#bdd2d4]">
                {(isBn ? activeStep.checksBn : activeStep.checks).map((check) => (
                  <li key={check} className="prose-justify flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#0e747a] dark:text-[#3fb8bf]"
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
