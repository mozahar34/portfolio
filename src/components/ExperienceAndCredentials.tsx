import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  PUBLISHED_GUIDES,
  REGIONAL_LANGUAGE_MATRIX,
  UI_COPY,
  WEB_PROJECTS,
  filterExperiences,
  type CertificationItem,
  type ExperienceFilter,
  type Locale,
  type PublishedGuideItem,
} from '../data/portfolioData';
import { ContactForm } from './ContactForm';
import { FaqSection } from './FaqSection';

interface ExperienceAndCredentialsProps {
  lang: Locale;
}

const FILTERS: ExperienceFilter[] = [
  'All',
  'Short-term project',
  'Contract',
  'Remote',
  'Self-Employed',
];

function GuideCover({ guide, lang }: { guide: PublishedGuideItem; lang: Locale }) {
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}${guide.coverSrc.replace(/^\.\//, '')}`;
  const alt = lang === 'bn' ? guide.coverAltBn : guide.coverAlt;
  const title = lang === 'bn' ? guide.titleBn : guide.title;

  return (
    <a
      href={guide.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={title}
      className="group/cover relative mx-auto mb-5 block w-full max-w-[210px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:border-slate-700 dark:bg-[#07111f]"
    >
      {failed ? (
        <div className="flex aspect-[2/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0b1f3a] via-[#132f55] to-[#1d4ed8] p-6 text-center text-white">
          <BookOpen className="mb-3 h-8 w-8 text-blue-200" aria-hidden="true" />
          <p className="font-display text-sm font-bold leading-snug text-white">
            {title}
          </p>
          <span className="mt-3 text-xs font-medium text-blue-200">
            {guide.penName}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="block aspect-[2/3] w-full object-contain transition-transform duration-300 group-hover/cover:scale-[1.02]"
        />
      )}
    </a>
  );
}

export function ExperienceAndCredentials({
  lang,
}: ExperienceAndCredentialsProps) {
  const copy = UI_COPY[lang];
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleExperiences = filterExperiences(
    PORTFOLIO_PROFILE.experiences,
    activeFilter
  );

  const handleCopyEmail = async () => {
    const email = PORTFOLIO_PROFILE.contact.email;
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      try {
        const input = document.createElement('textarea');
        input.value = email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2000);
      } catch {
        setCopiedEmail(false);
      }
    }
  };

  return (
    <>
      {/* FEATURED WEB PROJECT */}
      <section
        id="projects"
        className="border-b border-slate-200 bg-[#f6f8fb] py-20 transition-colors dark:border-slate-800 dark:bg-[#0c1a2e] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-10 lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.webProjectsKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.webProjectsTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.webProjectsLead}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {WEB_PROJECTS.map((project) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} — ${copy.visitWebsite}`}
                className="group grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-[#1d4ed8]/60 hover:shadow-[0_20px_50px_-28px_rgba(11,31,58,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:border-slate-700 dark:bg-[#07111f] dark:hover:border-blue-500/70 md:grid-cols-[320px_1fr]"
              >
                {project.imageSrc ? (
                  <div className="relative flex items-center justify-center overflow-hidden border-b border-slate-200 bg-white p-5 sm:p-6 md:border-r md:border-b-0 dark:border-slate-700">
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt ?? `${project.name} logo`}
                      loading="lazy"
                      className="block aspect-[3/2] w-full max-w-[300px] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="relative flex min-h-[180px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#fef3c7] via-[#fde68a]/70 to-[#bae6fd] p-8 text-center dark:from-[#1e293b] dark:via-[#1e3a5f] dark:to-[#0f2942]">
                    <div
                      className="pointer-events-none absolute -top-8 -left-8 h-28 w-28 rounded-full bg-white/45 blur-xl dark:bg-blue-400/10"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-amber-300/35 blur-2xl dark:bg-amber-300/10"
                      aria-hidden="true"
                    />
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-white/80 bg-white/85 text-[#0b1f3a] shadow-sm transition-transform duration-200 group-hover:scale-105 dark:border-slate-600 dark:bg-[#0c1a2e]/90 dark:text-amber-300">
                      <BookOpen className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="relative mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0b1f3a] dark:text-white">
                      {project.name}
                    </span>
                  </div>
                )}

                <div className="flex flex-col justify-between gap-6 p-7 sm:p-9">
                  <div>
                    <p className="mb-2 text-[12.5px] font-semibold tracking-[0.08em] text-[#1d4ed8] uppercase dark:text-blue-400">
                      {lang === 'bn' ? project.categoryBn : project.category}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0b1f3a] transition-colors group-hover:text-[#1d4ed8] dark:text-slate-100 dark:group-hover:text-blue-400 sm:text-[28px]">
                      {project.name}
                    </h3>
                    <p className="prose-justify mt-3 max-w-[62ch] text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
                      {lang === 'bn' ? project.subtitleBn : project.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px] font-medium text-slate-500 dark:text-slate-400">
                      {(lang === 'bn' ? project.tagsBn : project.tags).map(
                        (tag, idx) => (
                          <span key={tag} className="inline-flex items-center gap-4">
                            {idx > 0 && (
                              <span
                                className="text-slate-300 dark:text-slate-600"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                            )}
                            <span>{tag}</span>
                          </span>
                        )
                      )}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#0b1f3a] px-4 py-2 text-[13.5px] font-semibold text-white transition-colors group-hover:bg-[#1d4ed8] dark:bg-blue-600 dark:group-hover:bg-blue-500">
                      <span>{copy.visitWebsite}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLISHED GUIDES */}
      <section
        id="guides"
        className="border-b border-slate-200 bg-white py-20 transition-colors dark:border-slate-800 dark:bg-[#07111f] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-10 lg:max-w-[70ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.guidesKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.guidesTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.guidesLead}
            </p>
            <p className="mt-4 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-md border border-slate-200 bg-[#f6f8fb] px-3.5 py-2 text-[13.5px] text-slate-700 dark:border-slate-700 dark:bg-[#0c1a2e] dark:text-slate-200">
              <span>
                <strong className="font-semibold text-[#0b1f3a] dark:text-white">
                  {copy.guidesPenNameLabel}
                </strong>{' '}
                Xdrian T. Vale
              </span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>
                <strong className="font-semibold text-[#0b1f3a] dark:text-white">
                  {copy.guidesPrimaryAuthorLabel}
                </strong>{' '}
                {PORTFOLIO_PROFILE.name}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PUBLISHED_GUIDES.map((guide, index) => (
              <article
                key={guide.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#fafbfd] p-7 transition-all duration-200 hover:border-[#1d4ed8]/60 hover:bg-white hover:shadow-[0_18px_42px_-26px_rgba(11,31,58,0.25)] dark:border-slate-700 dark:bg-[#0c1a2e] dark:hover:border-blue-500/70"
              >
                <div>
                  <GuideCover guide={guide} lang={lang} />
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-[12px] font-semibold tracking-[0.06em] text-[#1d4ed8] uppercase dark:text-blue-400">
                      {lang === 'bn' ? guide.categoryBn : guide.category}
                    </span>
                    <span className="font-mono text-[12.5px] font-medium text-slate-400 tabular-nums dark:text-slate-500">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#0b1f3a] dark:text-slate-100">
                    <a
                      href={guide.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#1d4ed8] hover:underline hover:decoration-1 hover:underline-offset-4 dark:hover:text-blue-400"
                    >
                      {lang === 'bn' ? guide.titleBn : guide.title}
                    </a>
                  </h3>

                  <p className="mt-2 text-left text-[13.5px] font-medium leading-[1.52] text-slate-500 dark:text-slate-400">
                    {lang === 'bn' ? guide.subtitleBn : guide.subtitle}
                  </p>

                  <p className="mt-3.5 border-t border-slate-200/80 pt-3.5 text-left text-[14px] leading-[1.62] text-slate-600 dark:border-slate-700/70 dark:text-slate-300">
                    {lang === 'bn' ? guide.summaryBn : guide.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <span className="text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
                    {copy.guidesPenNameLabel} <strong className="font-semibold text-slate-700 dark:text-slate-200">{guide.penName}</strong>
                  </span>
                  <a
                    href={guide.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#0b1f3a] px-3.5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <span>{copy.guidesViewOnAmazon}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="border-b border-slate-200 bg-[#f6f8fb] py-20 transition-colors dark:border-slate-800 dark:bg-[#0c1a2e] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
                {copy.expKicker}
              </p>
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
                {copy.expTitle}
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter experience by engagement type"
              className="inline-flex flex-wrap items-center gap-1 self-start rounded-md border border-slate-200 bg-[#f6f8fb] p-1 dark:border-slate-700 dark:bg-[#0c1a2e]"
            >
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={active}
                    className={`min-h-[38px] cursor-pointer whitespace-nowrap shrink-0 rounded px-4 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1d4ed8] ${
                      active
                        ? 'bg-[#0b1f3a] text-white dark:bg-blue-600'
                        : 'text-slate-600 hover:text-[#0b1f3a] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0c1a2e]">
            {visibleExperiences.map((job) => (
              <article
                key={job.id}
                className="grid grid-cols-1 gap-5 px-6 py-8 md:grid-cols-[270px_1fr] md:gap-10 md:px-9 md:py-9"
              >
                <div>
                  <h3 className="font-display text-[17px] font-bold text-[#0b1f3a] dark:text-slate-100">
                    {job.organization}
                  </h3>
                  <p className="mt-1.5 font-mono text-[13.5px] font-medium text-slate-600 tabular-nums dark:text-slate-400">
                    {job.period}
                  </p>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#1d4ed8] dark:text-blue-400">
                    {job.engagementType}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3.5 font-display text-[21px] font-bold leading-snug tracking-tight text-[#0b1f3a] dark:text-slate-100">
                    {job.role}
                  </h4>
                  <ul className="list-disc space-y-2.5 pl-5 text-[16px] leading-[1.74] text-slate-600 marker:text-[#1d4ed8] dark:text-slate-300 dark:marker:text-blue-400">
                    {job.highlights.map((highlight) => (
                      <li key={highlight} className="prose-justify">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="prose-justify mt-6 text-[14.5px] leading-[1.7] text-slate-600 dark:text-slate-400">
            <strong className="font-semibold text-[#0b1f3a] dark:text-slate-200">
              {copy.projectMetricsPrefix}
            </strong>{' '}
            {PORTFOLIO_PROFILE.projectMetricsNote}
          </p>
        </div>
      </section>

      {/* CERTIFICATIONS & ASSESSMENTS — Dedicated Section */}
      <section
        id="certifications"
        className="border-b border-slate-200 bg-white py-20 transition-colors dark:border-slate-800 dark:bg-[#07111f] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-12 lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.certKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.certTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.certLead}
            </p>
          </div>

          {PORTFOLIO_PROFILE.certifications[0] && (
            <article className="mb-5 flex flex-col justify-between gap-4 rounded-lg border border-slate-200 bg-[#0b1f3a] p-7 text-white dark:border-slate-700 dark:bg-[#050d18] sm:flex-row sm:items-center sm:px-9 sm:py-8">
              <div>
                <p className="mb-2 flex items-center gap-3 text-[13px] font-semibold text-blue-300">
                  <span>{PORTFOLIO_PROFILE.certifications[0].issuer}</span>
                  <span className="text-white/30" aria-hidden="true">·</span>
                  <span className="font-mono text-slate-300 tabular-nums">01</span>
                </p>
                <h3 className="font-display text-[20px] font-bold leading-snug tracking-tight text-white sm:text-[22px]">
                  {PORTFOLIO_PROFILE.certifications[0].title}
                </h3>
              </div>
              {PORTFOLIO_PROFILE.certifications[0].detail && (
                <p className="shrink-0 font-mono text-[15px] font-semibold text-blue-200 tabular-nums sm:text-right sm:text-[17px]">
                  {PORTFOLIO_PROFILE.certifications[0].detail}
                </p>
              )}
            </article>
          )}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {(PORTFOLIO_PROFILE.certifications.slice(1) as CertificationItem[]).map((cert, index, arr) => {
              const isWide =
                arr.length % 2 === 1 && index === arr.length - 1;

              return (
                <article
                  key={`${cert.issuer}-${cert.title}`}
                  className={`flex flex-col justify-between rounded-lg border border-slate-200 bg-[#fafbfd] p-6 transition-colors duration-150 hover:border-[#1d4ed8]/50 hover:bg-white dark:border-slate-800 dark:bg-[#0c1a2e] dark:hover:border-blue-500/60 sm:p-7 ${
                    isWide ? 'md:col-span-2 md:flex-row md:items-center md:justify-between md:gap-8' : ''
                  }`}
                >
                  <div className={isWide ? 'min-w-0 flex-1' : ''}>
                    <div className="mb-3 flex items-baseline justify-between gap-3">
                      <span className="text-[13px] font-semibold text-[#1d4ed8] dark:text-blue-400">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[12.5px] text-slate-400 tabular-nums">
                        {String(index + 2).padStart(2, '0')}
                      </span>
                    </div>
                    <h3
                      className={`font-display font-bold leading-[1.4] text-[#0b1f3a] dark:text-slate-100 ${
                        isWide ? 'text-[19px] sm:text-[21px]' : 'text-[17px]'
                      }`}
                    >
                      {cert.certificateUrl ? (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-[#1d4ed8] hover:underline hover:underline-offset-4 dark:hover:text-blue-400"
                        >
                          {cert.title}
                        </a>
                      ) : (
                        cert.title
                      )}
                    </h3>
                    {(cert.issuedDate || cert.credentialId) && (
                      <p className="mt-2 font-mono text-[12.5px] text-slate-500 dark:text-slate-400">
                        {[
                          cert.issuedDate,
                          cert.credentialId ? `ID: ${cert.credentialId}` : null,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}
                  </div>

                  {(cert.detail || cert.certificateUrl) && (
                    <div
                      className={`flex flex-wrap items-center justify-between gap-3 ${
                        isWide
                          ? 'mt-5 shrink-0 border-t border-slate-200 pt-3.5 dark:border-slate-800 md:mt-0 md:flex-col md:items-end md:border-t-0 md:border-l md:pl-8 md:pt-0'
                          : 'mt-5 border-t border-slate-200 pt-3.5 dark:border-slate-800'
                      }`}
                    >
                      <span className="font-mono text-[13px] font-medium text-slate-600 dark:text-slate-400">
                        {cert.detail ?? ''}
                      </span>
                      {cert.certificateUrl && (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[#1d4ed8] underline-offset-4 transition-colors hover:underline dark:text-blue-400"
                        >
                          <span>{copy.verifyCertificate}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <p className="prose-justify mt-10 border-t border-slate-200 pt-6 text-[15.5px] leading-[1.72] text-slate-600 dark:border-slate-800 dark:text-slate-300">
            <strong className="font-semibold text-[#0b1f3a] dark:text-slate-100">
              {copy.additionalPrefix}
            </strong>{' '}
            {PORTFOLIO_PROFILE.certificationsNote}
          </p>
        </div>
      </section>

      {/* EDUCATION — Dedicated Section */}
      <section
        id="education"
        className="border-b border-slate-200 bg-[#f6f8fb] py-20 transition-colors dark:border-slate-800 dark:bg-[#0c1a2e] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-12 lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.eduKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.eduTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.eduLead}
            </p>
          </div>

          <div className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0c1a2e]">
            {PORTFOLIO_PROFILE.education.map((item) => (
              <article
                key={item.degree}
                className="grid grid-cols-1 gap-3 px-6 py-8 sm:px-9 sm:py-9 md:grid-cols-[220px_1fr] md:items-baseline md:gap-10"
              >
                <span className="font-mono text-[15px] font-semibold text-[#1d4ed8] tabular-nums dark:text-blue-400">
                  {item.period}
                </span>
                <div>
                  <h3 className="font-display text-[20px] font-bold tracking-tight text-[#0b1f3a] dark:text-slate-100">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-[16px] font-medium text-slate-600 dark:text-slate-300">
                    {item.institution}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES & AREA OF INTEREST — Dedicated Section */}
      <section
        id="languages"
        className="bg-white py-20 transition-colors dark:bg-[#07111f] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-12 lg:max-w-[66ch]">
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-[#1d4ed8] dark:text-blue-400">
              {copy.langKicker}
            </p>
            <h2 className="mb-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[38px]">
              {copy.langTitle}
            </h2>
            <p className="prose-justify text-[16.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
              {copy.langLead}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PORTFOLIO_PROFILE.languages.map((langItem) => (
              <article
                key={langItem.language}
                className="rounded-lg border border-slate-200 bg-[#fafbfd] p-8 dark:border-slate-800 dark:bg-[#0c1a2e]"
              >
                <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <h3 className="font-display text-[24px] font-bold tracking-tight text-[#0b1f3a] dark:text-slate-100">
                    {langItem.language}
                  </h3>
                  <span className="text-[14px] font-semibold text-[#1d4ed8] dark:text-blue-400">
                    {langItem.level}
                  </span>
                </div>
                <p className="prose-justify text-[16px] leading-[1.75] text-slate-600 dark:text-slate-300">
                  {langItem.scope}.
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#07111f]">
            <h3 className="border-b border-slate-200 bg-[#fafbfd] px-6 py-4 text-[13px] font-bold tracking-[0.08em] text-[#0b1f3a] dark:border-slate-800 dark:bg-[#0f223d] dark:text-slate-100">
              {copy.regionalMatrixLabel}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#f6f8fb] text-[12px] font-bold tracking-[0.06em] text-slate-500 uppercase dark:border-slate-800 dark:bg-[#0c1a2e] dark:text-slate-400">
                    <th className="w-[24%] px-6 py-3.5 whitespace-nowrap">
                      {copy.colVariant}
                    </th>
                    <th className="w-[15%] border-l border-slate-200/80 px-6 py-3.5 text-center whitespace-nowrap dark:border-slate-800">
                      {copy.colLevel}
                    </th>
                    <th className="w-[61%] border-l border-slate-200/80 px-6 py-3.5 dark:border-slate-800">
                      {copy.colScope}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {REGIONAL_LANGUAGE_MATRIX.map((row) => (
                    <tr
                      key={row.variant}
                      className="even:bg-[#fafbfd] transition-colors hover:bg-blue-50/25 dark:even:bg-[#0c1a2e]/45 dark:hover:bg-[#0f223d]/55"
                    >
                      <td className="px-6 py-4 font-semibold text-[#0b1f3a] whitespace-nowrap dark:text-slate-100">
                        {lang === 'bn' ? row.variantBn : row.variant}
                      </td>
                      <td className="border-l border-slate-200/80 px-6 py-4 text-center whitespace-nowrap dark:border-slate-800">
                        <span className="inline-flex items-center rounded-sm border border-blue-200/90 bg-blue-50 px-2.5 py-0.5 text-[12.5px] font-semibold text-[#1d4ed8] dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-300">
                          {lang === 'bn' ? row.proficiencyBn : row.proficiency}
                        </span>
                      </td>
                      <td className="prose-justify border-l border-slate-200/80 px-6 py-4 leading-[1.65] text-slate-600 dark:border-slate-800 dark:text-slate-300">
                        {lang === 'bn' ? row.focusBn : row.focus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800">
            <h3 className="mb-7 text-[13px] font-bold tracking-[0.1em] text-slate-500 dark:text-slate-400">
              {copy.areaOfInterest}
            </h3>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              {PORTFOLIO_PROFILE.interestGroups.map((group) => (
                <div
                  key={group.id}
                  className="border-t border-slate-200 pt-5 dark:border-slate-800"
                >
                  <h4 className="mb-3.5 font-display text-[17px] font-bold leading-snug text-[#0b1f3a] dark:text-slate-100">
                    {group.title}
                  </h4>
                  <ul className="list-disc space-y-2 pl-4 text-[15px] leading-[1.65] text-slate-600 marker:text-[#1d4ed8]/70 dark:text-slate-300 dark:marker:text-blue-400/80">
                    {group.items.map((item) => (
                      <li key={item} className="prose-justify">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection lang={lang} />

      {/* CONTACT */}
      <section
        id="contact"
        className="bg-[#0b1f3a] py-20 text-white dark:bg-[#050d18] lg:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-12 xl:px-14">
          <div>
            <p className="mb-3 text-[13px] font-semibold tracking-[0.12em] text-blue-300">
              {copy.contactKicker}
            </p>
            <h2 className="mb-4 font-display text-3xl font-bold tracking-[-0.025em] text-white text-balance sm:text-[38px] sm:leading-[1.15]">
              {copy.contactTitle}
            </h2>
            <p className="prose-justify mb-8 max-w-[56ch] text-[16.5px] leading-[1.75] text-slate-300">
              {copy.contactLead}
            </p>

            <div className="divide-y divide-white/15 border-y border-white/15">
              <div className="flex items-center justify-between gap-3 py-5">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                  className="flex min-w-0 flex-1 items-center gap-4 text-white transition-colors hover:text-blue-200"
                >
                  <Mail className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-[13px] text-slate-400">Email</span>
                    <span className="block truncate text-[16px] font-semibold">
                      {PORTFOLIO_PROFILE.contact.email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded border border-white/25 px-3.5 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PORTFOLIO_PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 py-5 text-white transition-colors hover:text-blue-200"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
                <div>
                  <span className="block text-[13px] text-slate-400">WhatsApp</span>
                  <span className="font-mono text-[15.5px] font-semibold tabular-nums">
                    {PORTFOLIO_PROFILE.contact.whatsappDisplay}
                  </span>
                </div>
              </a>

              <a
                href={PORTFOLIO_PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 py-5 text-white transition-colors hover:text-blue-200"
              >
                <Linkedin className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
                <div>
                  <span className="block text-[13px] text-slate-400">LinkedIn</span>
                  <span className="text-[15.5px] font-semibold">
                    {PORTFOLIO_PROFILE.contact.linkedinDisplay}
                  </span>
                </div>
              </a>
            </div>
          </div>

          <ContactForm lang={lang} />
        </div>
      </section>

      <footer className="no-print border-t border-slate-200 bg-white py-7 text-[14px] text-slate-500 transition-colors dark:border-slate-800 dark:bg-[#07111f] dark:text-slate-400">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-14">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>
              © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{PORTFOLIO_PROFILE.contact.location}</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <a
              href={PORTFOLIO_PROFILE.contact.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-600 transition-colors hover:text-[#1d4ed8] dark:text-slate-300 dark:hover:text-blue-400"
            >
              {PORTFOLIO_PROFILE.contact.portfolioDisplay}
            </a>
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-semibold text-[#0b1f3a] transition-colors hover:text-[#1d4ed8] dark:text-slate-100 dark:hover:text-blue-400"
          >
            <span>{copy.backToTop}</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
