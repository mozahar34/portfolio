import { useState } from 'react';
import {
  AudioLines,
  BrainCircuit,
  Check,
  Copy,
  Download,
  FileSearch,
  Globe2,
  ScanEye,
  ShieldCheck,
} from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  UI_COPY,
  buildRecruiterBriefText,
  type Locale,
} from '../data/portfolioData';
import {
  downloadResumePdf,
  getResumePdfHref,
} from '../utils/downloadResume';
import { CrosshatchAccent, LoopSquiggle } from './ReferenceMotifs';

interface ExpertiseAndProcessProps {
  lang: Locale;
}

const SKILL_ICONS = [
  BrainCircuit,
  ShieldCheck,
  AudioLines,
  ScanEye,
  Globe2,
  FileSearch,
];

export function ExpertiseAndProcess({ lang }: ExpertiseAndProcessProps) {
  const copy = UI_COPY[lang];
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const portraitSrc = `${import.meta.env.BASE_URL}${PORTFOLIO_PROFILE.portraitPrimarySrc.replace(/^\.\//, '')}?v=2`;
  const resumePdfHref = getResumePdfHref(PORTFOLIO_PROFILE.resumePdfUrl);

  const handleDownloadResume = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    void downloadResumePdf(resumePdfHref, PORTFOLIO_PROFILE.resumePdfFilename);
  };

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

  // Split skills into 2 columns so the right column can be vertically staggered like the reference
  const leftColSkills = PORTFOLIO_PROFILE.skillGroups.filter((_, i) => i % 2 === 0);
  const rightColSkills = PORTFOLIO_PROFILE.skillGroups.filter((_, i) => i % 2 === 1);

  return (
    <>
      {/* ABOUT ME — Exact reference layout: circular portrait + 3 orbiting teal badges on left, teal Playfair H2 on right */}
      <section
        id="about"
        className="relative overflow-hidden bg-white py-20 transition-colors dark:bg-[#07171a] lg:py-24"
      >
        <LoopSquiggle className="absolute top-12 left-6 hidden h-12 w-12 lg:block xl:left-12" />

        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12 xl:px-14">
          {/* Left: Reference circular portrait with 3 orbiting circular teal badges */}
          <div className="relative mx-auto flex w-full max-w-[380px] items-center justify-center py-6 sm:max-w-[420px]">
            {/* Pale icy-teal solid circle backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-br from-[#d9edee] via-[#eaf6f6] to-[#cbe5e7] dark:from-[#0f343a] dark:via-[#0b272c] dark:to-[#113d44]"
            />

            <div className="relative z-10 aspect-square w-[78%] overflow-hidden rounded-full border-[6px] border-white bg-[#e4f2f3] shadow-[0_22px_54px_-24px_rgba(12,34,38,0.28)] dark:border-[#1c4148] dark:bg-[#0b2125]">
              {portraitFailed ? (
                <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#0c2b2f] to-[#0e747a] text-white">
                  <span className="font-display text-4xl font-bold">
                    {PORTFOLIO_PROFILE.initials}
                  </span>
                </div>
              ) : (
                <img
                  src={portraitSrc}
                  alt={`${PORTFOLIO_PROFILE.name} — About`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              )}
            </div>

            {/* 3 Orbiting Teal Badges matching reference (php / atom / python positions) */}
            <div
              aria-hidden="true"
              className="absolute top-6 right-2 z-20 flex h-[74px] w-[74px] flex-col items-center justify-center rounded-full border-[3.5px] border-white bg-gradient-to-br from-[#1d949b] to-[#0c656b] text-white shadow-[0_14px_30px_-10px_rgba(14,116,122,0.55)] dark:border-[#07171a]"
            >
              <span className="font-display text-[17px] font-bold leading-none">
                RLHF
              </span>
              <span className="mt-0.5 text-[8.5px] font-semibold tracking-wider text-[#d4f4f5] uppercase">
                LLM
              </span>
            </div>

            <div
              aria-hidden="true"
              className="absolute top-[42%] -left-1 z-20 flex h-[70px] w-[70px] items-center justify-center rounded-full border-[3.5px] border-white bg-gradient-to-br from-[#178a91] to-[#0b5e63] text-white shadow-[0_14px_30px_-10px_rgba(14,116,122,0.55)] dark:border-[#07171a]"
            >
              <ShieldCheck className="h-7 w-7" />
            </div>

            <div
              aria-hidden="true"
              className="absolute right-8 bottom-3 z-20 flex h-[68px] w-[68px] flex-col items-center justify-center rounded-full border-[3.5px] border-white bg-gradient-to-br from-[#1d949b] to-[#0e747a] text-white shadow-[0_14px_30px_-10px_rgba(14,116,122,0.55)] dark:border-[#07171a]"
            >
              <span className="font-mono text-[15px] font-bold leading-none">
                100%
              </span>
              <span className="mt-0.5 text-[8.5px] font-semibold tracking-wider text-[#d4f4f5] uppercase">
                QA
              </span>
            </div>
          </div>

          {/* Right: Editorial About narrative + teal sub-blocks for Snapshot facts */}
          <div className="min-w-0">
            <p className="kicker-dash mb-3">{copy.summaryKicker}</p>
            <h2 className="ref-h2 mb-5 text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-balance sm:text-[42px]">
              {copy.summaryTitle}
            </h2>

            <div className="space-y-4 text-[15px] leading-[1.8] text-[#52696d] dark:text-[#bdd2d4] sm:text-[15.5px]">
              {copy.summaryParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)} className="prose-justify w-full">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Clean two-column fact highlights matching reference teal sub-heading rhythm */}
            <dl className="mt-7 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-[#e2eeef] pt-6 sm:grid-cols-2 dark:border-[#1c4148]">
              {PORTFOLIO_PROFILE.profileFacts.map((fact) => (
                <div key={fact.term} className="min-w-0">
                  <dt className="font-sans text-[12.5px] font-bold tracking-[0.02em] text-[#0e747a] dark:text-[#4dd0d7]">
                    {fact.term}
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-medium text-[#2c4448] tabular-nums dark:text-[#e6f4f5]">
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2eeef] pt-5 dark:border-[#1c4148]">
              <div className="min-w-0 flex-1">
                <p className="mb-1.5 text-[11px] font-bold tracking-[0.1em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                  {copy.platformsLabel}
                </p>
                <p
                  aria-label={copy.platformsLabel}
                  className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-semibold text-[#0c2226] dark:text-[#e3f2f3]"
                >
                  {PORTFOLIO_PROFILE.platforms.map((platform, idx) => (
                    <span
                      key={platform}
                      className="inline-flex items-center gap-2.5"
                    >
                      <span>{platform}</span>
                      {idx < PORTFOLIO_PROFILE.platforms.length - 1 && (
                        <span
                          className="text-[#0e747a]/40 dark:text-[#3fb8bf]/40"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#0e747a]/40 bg-white px-4 py-2 text-[11.5px] font-bold tracking-[0.06em] text-[#0e747a] uppercase transition-colors hover:bg-[#0e747a] hover:text-white dark:border-[#3fb8bf]/45 dark:bg-[#0f2a2f] dark:text-[#56cbd2] dark:hover:bg-[#198f96] dark:hover:text-white"
              >
                {copiedBrief ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
          </div>
        </div>
      </section>

      {/* SERVICES / SKILLS — Exact reference asymmetric split: Left text + button, Right staggered white floating cards */}
      <section
        id="skills"
        className="relative overflow-hidden bg-white py-20 transition-colors dark:bg-[#07171a] lg:py-24"
      >
        <CrosshatchAccent className="absolute top-12 left-4 hidden h-20 w-20 lg:block xl:left-10" />

        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-12 xl:px-14">
          <div className="lg:sticky lg:top-28">
            <p className="kicker-dash mb-3">{copy.skillsKicker}</p>
            <h2 className="ref-h2 mb-5 text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-balance sm:text-[42px]">
              {copy.skillsTitle}
            </h2>
            <p className="prose-justify mb-8 max-w-[50ch] text-[15px] leading-[1.8] text-[#52696d] dark:text-[#bdd2d4] sm:text-[15.5px]">
              {copy.skillsLead}
            </p>
            <a
              href={resumePdfHref}
              download={PORTFOLIO_PROFILE.resumePdfFilename}
              onClick={handleDownloadResume}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-[#0e747a] px-7 py-2.5 text-[12px] font-bold tracking-[0.08em] text-white uppercase shadow-[0_12px_26px_-12px_rgba(14,116,122,0.55)] transition-colors hover:bg-[#0b5b60] dark:bg-[#198f96] dark:hover:bg-[#23a3aa]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.downloadResume}</span>
            </a>
          </div>

          {/* Staggered 2-column floating white cards matching reference "What I Provide" */}
          <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="space-y-5 sm:space-y-6">
              {leftColSkills.map((group, idx) => {
                const realIdx = idx * 2;
                const Icon = SKILL_ICONS[realIdx % SKILL_ICONS.length];
                return (
                  <article
                    key={group.id}
                    className="ref-card-shadow group flex flex-col items-center rounded-[6px] border border-[#edf5f6] bg-white px-7 py-9 text-center transition-transform duration-200 hover:-translate-y-1 dark:border-[#1c4148] dark:bg-[#0f2a2f]"
                  >
                    <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-[4px] bg-[#0e747a] text-white shadow-[0_10px_22px_-8px_rgba(14,116,122,0.58)] transition-transform duration-200 group-hover:scale-105 dark:bg-[#198f96]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mb-3 font-sans text-[17.5px] font-bold leading-snug text-[#0e747a] dark:text-[#56cbd2]">
                      {group.title}
                    </h3>
                    <ul className="space-y-1.5 text-[13.5px] leading-[1.58] text-[#52696d] dark:text-[#bdd2d4]">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <div className="space-y-5 sm:mt-12 sm:space-y-6">
              {rightColSkills.map((group, idx) => {
                const realIdx = idx * 2 + 1;
                const Icon = SKILL_ICONS[realIdx % SKILL_ICONS.length];
                return (
                  <article
                    key={group.id}
                    className="ref-card-shadow group flex flex-col items-center rounded-[6px] border border-[#edf5f6] bg-white px-7 py-9 text-center transition-transform duration-200 hover:-translate-y-1 dark:border-[#1c4148] dark:bg-[#0f2a2f]"
                  >
                    <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-[4px] bg-[#0e747a] text-white shadow-[0_10px_22px_-8px_rgba(14,116,122,0.58)] transition-transform duration-200 group-hover:scale-105 dark:bg-[#198f96]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mb-3 font-sans text-[17.5px] font-bold leading-snug text-[#0e747a] dark:text-[#56cbd2]">
                      {group.title}
                    </h3>
                    <ul className="space-y-1.5 text-[13.5px] leading-[1.58] text-[#52696d] dark:text-[#bdd2d4]">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4-UP ELEVATED METRIC CARDS BAND — Positioned directly under Services just like the reference */}
      <section
        aria-label="Career metrics"
        className="band-icy-wash border-y border-[#dbecef] py-12 dark:border-[#1c4148] sm:py-14"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-5 sm:grid-cols-2 sm:gap-5 sm:px-8 lg:grid-cols-4 lg:px-12 xl:px-14">
          {copy.metrics.map((metric) => (
            <div
              key={metric.value}
              className="ref-card-shadow flex flex-col items-center justify-center rounded-[4px] border border-white bg-white px-6 py-8 text-center transition-transform duration-150 hover:-translate-y-0.5 dark:border-[#1c4148] dark:bg-[#0f2a2f]"
            >
              <strong className="font-display block text-[32px] font-bold leading-none tracking-[-0.02em] text-[#0c2226] tabular-nums dark:text-[#f0f9f9] sm:text-[38px]">
                {metric.value}
              </strong>
              <span className="mt-3 block text-[11.5px] font-bold tracking-[0.09em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
