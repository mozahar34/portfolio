import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  UI_COPY,
  buildRecruiterBriefText,
  type Locale,
} from '../data/portfolioData';

interface ExpertiseAndProcessProps {
  lang: Locale;
}

export function ExpertiseAndProcess({ lang }: ExpertiseAndProcessProps) {
  const copy = UI_COPY[lang];
  const [copiedBrief, setCopiedBrief] = useState(false);

  const handleCopyBrief = async () => {
    const text = buildRecruiterBriefText(lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      try {
        const el = document.createElement('textarea');
        el.value = text;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        el.remove();
        setCopiedBrief(true);
        window.setTimeout(() => setCopiedBrief(false), 2200);
      } catch {
        setCopiedBrief(false);
      }
    }
  };

  return (
    <>
      <section
        id="about"
        className="bg-white py-20 transition-colors dark:bg-[#07111f] lg:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[1.35fr_0.95fr] lg:gap-16 lg:px-12 xl:px-14">
          <div className="min-w-0">
            <p className="mb-2.5 text-[12px] font-semibold tracking-[0.11em] text-[#1d4ed8] dark:text-blue-400">
              {copy.summaryKicker}
            </p>
            <h2 className="mb-5 font-display text-[24px] font-semibold leading-[1.24] tracking-[-0.015em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[30px]">
              {copy.summaryTitle}
            </h2>

            <div className="space-y-4 text-[15px] leading-[1.74] text-slate-600 dark:text-slate-300 sm:text-[15.5px]">
              {copy.summaryParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)} className="prose-justify w-full">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9 border-t border-slate-200 pt-6 dark:border-slate-800">
              <p className="mb-3.5 text-[13px] font-semibold tracking-[0.06em] text-slate-500 dark:text-slate-400">
                {copy.platformsLabel}
              </p>
              <ul
                aria-label={copy.platformsLabel}
                className="flex w-full flex-wrap items-center gap-2"
              >
                {PORTFOLIO_PROFILE.platforms.map((platform) => (
                  <li
                    key={platform}
                    className="inline-flex max-w-full flex-none items-center justify-center whitespace-nowrap rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-center text-[13px] font-medium leading-tight text-[#0b1f3a] transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0c1a2e] dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-[#132640]"
                  >
                    {platform}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="min-w-0 rounded-lg border border-slate-200 bg-[#fafbfd] dark:border-slate-800 dark:bg-[#0c1a2e]">
            <h3 className="border-b border-slate-200 px-6 py-4 text-[13px] font-bold tracking-[0.08em] text-[#0b1f3a] dark:border-slate-800 dark:text-slate-100">
              {copy.snapshotTitle}
            </h3>
            <dl className="divide-y divide-slate-200 text-[15px] dark:divide-slate-800">
              {PORTFOLIO_PROFILE.profileFacts.map((fact) => (
                <div
                  key={fact.term}
                  className="flex items-baseline justify-between gap-4 px-6 py-3.5"
                >
                  <dt className="shrink-0 font-medium text-slate-500 dark:text-slate-400">
                    {fact.term}
                  </dt>
                  <dd className="text-right font-semibold text-[#0b1f3a] tabular-nums dark:text-slate-100">
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-slate-200 px-6 py-4 dark:border-slate-800">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-[13px] font-semibold text-[#0b1f3a] transition-colors hover:border-[#0b1f3a] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:border-slate-700 dark:bg-[#07111f] dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-900"
              >
                {copiedBrief ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#166534] dark:text-emerald-400" aria-hidden="true" />
                    <span>{copy.copiedBrief}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.copyBrief}</span>
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>
      </section>

      <section
        id="skills"
        className="border-y border-slate-200 bg-[#f6f8fb] py-20 transition-colors dark:border-slate-800 dark:bg-[#0c1a2e] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-12 lg:max-w-[66ch]">
            <p className="mb-2.5 text-[12px] font-semibold tracking-[0.11em] text-[#1d4ed8] dark:text-blue-400">
              {copy.skillsKicker}
            </p>
            <h2 className="mb-3 font-display text-[24px] font-semibold leading-[1.24] tracking-[-0.015em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[30px]">
              {copy.skillsTitle}
            </h2>
            <p className="prose-justify text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300 sm:text-[15.5px]">
              {copy.skillsLead}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 dark:border-slate-800 dark:bg-slate-800 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_PROFILE.skillGroups.map((group, index) => (
              <article
                key={group.id}
                className="flex flex-col bg-white p-8 transition-colors duration-150 hover:bg-[#fafbfd] dark:bg-[#07111f] dark:hover:bg-[#0f223d] lg:p-9"
              >
                <span className="font-mono mb-3 text-[13px] font-medium text-[#1d4ed8] tabular-nums dark:text-blue-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-3.5 font-sans text-[17.5px] font-semibold leading-snug tracking-[-0.01em] text-[#0b1f3a] dark:text-slate-100">
                  {group.title}
                </h3>
                <ul className="list-disc space-y-2 pl-4 text-[14.5px] leading-[1.64] text-slate-600 marker:text-[#1d4ed8]/70 dark:text-slate-300 dark:marker:text-blue-400/80">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
