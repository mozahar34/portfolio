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
import { LoopSquiggle } from './ReferenceMotifs';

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
      className="group/cover relative mx-auto mb-5 block w-full max-w-[210px] overflow-hidden rounded-[6px] border border-[#d5e6e8] bg-[#f4fafa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a] dark:border-[#1c4148] dark:bg-[#0b2125]"
    >
      {failed ? (
        <div className="flex aspect-[2/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0c2226] via-[#0e565c] to-[#0e747a] p-6 text-center text-white">
          <BookOpen className="mb-3 h-8 w-8 text-[#b4e8ea]" aria-hidden="true" />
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
  const [contactPortraitFailed, setContactPortraitFailed] = useState(false);
  const contactPortraitSrc = `${import.meta.env.BASE_URL}${PORTFOLIO_PROFILE.portraitPrimarySrc.replace(/^\.\//, '')}?v=2`;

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
        className="band-icy-wash border-b border-[#d5e6e8] py-20 transition-colors dark:border-[#1c4148] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-10 lg:max-w-[66ch]">
            <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.webProjectsKicker}
            </p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.webProjectsTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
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
                className="group grid grid-cols-1 overflow-hidden rounded-[8px] border border-white bg-white shadow-[0_18px_46px_-26px_rgba(12,34,38,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0e747a]/40 hover:shadow-[0_24px_54px_-28px_rgba(14,116,122,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none dark:hover:border-[#3fb8bf]/60 md:grid-cols-[320px_1fr]"
              >
                {project.imageSrc ? (
                  <div className="relative flex items-center justify-center overflow-hidden border-b border-[#e2eeef] bg-white p-5 sm:p-6 md:border-r md:border-b-0 dark:border-[#1c4148]">
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt ?? `${project.name} logo`}
                      loading="lazy"
                      className="block aspect-[3/2] w-full max-w-[300px] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="relative flex min-h-[180px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#dff1f2] via-[#ebf6f7] to-[#cfe8ea] p-8 text-center dark:from-[#0f2f34] dark:via-[#143d44] dark:to-[#0b2328]">
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-[8px] border border-white/80 bg-white/90 text-[#0e747a] shadow-sm transition-transform duration-200 group-hover:scale-105 dark:border-[#1c4148] dark:bg-[#0b2125] dark:text-[#56cbd2]">
                      <BookOpen className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="relative mt-4 font-display text-3xl font-bold tracking-tight text-[#0c2226] dark:text-white">
                      {project.name}
                    </span>
                  </div>
                )}

                <div className="flex flex-col justify-between gap-6 p-7 sm:p-9">
                  <div>
                    <p className="mb-2 text-[12px] font-bold tracking-[0.09em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                      {lang === 'bn' ? project.categoryBn : project.category}
                    </p>
                    <h3 className="font-display text-[26px] font-bold tracking-tight text-[#0c2226] transition-colors group-hover:text-[#0e747a] dark:text-[#f0f9f9] dark:group-hover:text-[#56cbd2] sm:text-[30px]">
                      {project.name}
                    </h3>
                    <p className="prose-justify mt-3 max-w-[62ch] text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
                      {lang === 'bn' ? project.subtitleBn : project.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e2eeef] pt-5 dark:border-[#1c4148]">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px] font-medium text-[#61767a] dark:text-[#98b6b9]">
                      {(lang === 'bn' ? project.tagsBn : project.tags).map(
                        (tag, idx) => (
                          <span key={tag} className="inline-flex items-center gap-4">
                            {idx > 0 && (
                              <span
                                className="text-[#0e747a]/35 dark:text-[#3fb8bf]/40"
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
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-[#0e747a] px-5 py-2.5 text-[12px] font-bold tracking-[0.06em] text-white uppercase transition-colors group-hover:bg-[#0b5b60] dark:bg-[#198f96] dark:group-hover:bg-[#23a3aa]">
                      <span>{copy.visitWebsite}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
        className="border-b border-[#d5e6e8] bg-white py-20 transition-colors dark:border-[#1c4148] dark:bg-[#07171a] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-10 lg:max-w-[70ch]">
            <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.guidesKicker}
            </p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.guidesTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
              {copy.guidesLead}
            </p>
            <p className="mt-4 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-[4px] border border-[#d5e6e8] bg-[#f4fafa] px-3.5 py-2 text-[13.5px] text-[#465b5f] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:text-[#bdd2d4]">
              <span>
                <strong className="font-semibold text-[#0c2226] dark:text-white">
                  {copy.guidesPenNameLabel}
                </strong>{' '}
                Xdrian T. Vale
              </span>
              <span className="text-[#0e747a]/35 dark:text-[#3fb8bf]/40" aria-hidden="true">
                ·
              </span>
              <span>
                <strong className="font-semibold text-[#0c2226] dark:text-white">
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
                className="flex flex-col justify-between rounded-[8px] border border-[#d5e6e8] bg-[#f9fcfc] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0e747a]/45 hover:bg-white hover:shadow-[0_18px_42px_-26px_rgba(12,34,38,0.2)] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:hover:border-[#3fb8bf]/60"
              >
                <div>
                  <GuideCover guide={guide} lang={lang} />
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-[11.5px] font-bold tracking-[0.07em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
                      {lang === 'bn' ? guide.categoryBn : guide.category}
                    </span>
                    <span className="font-mono text-[12px] font-medium text-[#7b9397] tabular-nums dark:text-[#6f8f93]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[19px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#0c2226] dark:text-[#f0f9f9]">
                    <a
                      href={guide.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#0e747a] hover:underline hover:decoration-1 hover:underline-offset-4 dark:hover:text-[#56cbd2]"
                    >
                      {lang === 'bn' ? guide.titleBn : guide.title}
                    </a>
                  </h3>

                  <p className="mt-2 text-left text-[13.5px] font-medium leading-[1.52] text-[#61767a] dark:text-[#98b6b9]">
                    {lang === 'bn' ? guide.subtitleBn : guide.subtitle}
                  </p>

                  <p className="mt-3.5 border-t border-[#e2eeef] pt-3.5 text-left text-[14px] leading-[1.64] text-[#465b5f] dark:border-[#1c4148] dark:text-[#bdd2d4]">
                    {lang === 'bn' ? guide.summaryBn : guide.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2eeef] pt-4 dark:border-[#1c4148]">
                  <span className="text-[12.5px] font-medium text-[#61767a] dark:text-[#98b6b9]">
                    {copy.guidesPenNameLabel} <strong className="font-semibold text-[#0c2226] dark:text-[#e3f2f3]">{guide.penName}</strong>
                  </span>
                  <a
                    href={guide.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-[#0e747a] px-4 py-2 text-[11.5px] font-bold tracking-[0.05em] text-white uppercase transition-colors hover:bg-[#0b5b60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a] dark:bg-[#198f96] dark:hover:bg-[#23a3aa]"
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
        className="band-icy-wash relative overflow-hidden border-b border-[#dbecef] py-20 transition-colors dark:border-[#1c4148] lg:py-24"
      >
        <LoopSquiggle className="absolute top-12 right-6 hidden h-12 w-12 lg:block xl:right-12" />
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          {/* Reference-inspired muted platform wordmark showcase */}
          <div className="mb-12 rounded-[8px] border border-white bg-white/85 px-6 py-7 shadow-[0_14px_34px_-24px_rgba(12,34,38,0.16)] dark:border-[#1c4148] dark:bg-[#0f2a2f]/90 dark:shadow-none sm:px-8">
            <p className="kicker-dash mb-4">{copy.platformsLabel}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 sm:gap-x-10">
              {PORTFOLIO_PROFILE.platforms.slice(0, 8).map((platform) => (
                <span
                  key={platform}
                  className="font-display text-[19px] font-bold tracking-[-0.015em] text-[#6d878b]/85 transition-colors hover:text-[#0e747a] dark:text-[#86adb2]/80 dark:hover:text-[#56cbd2] sm:text-[22px]"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="kicker-dash mb-3">{copy.expKicker}</p>
              <h2 className="ref-h2 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
                {copy.expTitle}
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter experience by engagement type"
              className="inline-flex flex-wrap items-center gap-1 self-start rounded-[6px] border border-[#d5e6e8] bg-white p-1 dark:border-[#1c4148] dark:bg-[#0b2125]"
            >
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={active}
                    className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-[4px] px-4 py-1.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0e747a] ${
                      active
                        ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                        : 'text-[#465b5f] hover:text-[#0c2226] dark:text-[#bdd2d4] dark:hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#e2eeef] overflow-hidden rounded-[8px] border border-white bg-white shadow-[0_18px_46px_-28px_rgba(12,34,38,0.18)] dark:divide-[#1c4148] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none">
            {visibleExperiences.map((job) => (
              <article
                key={job.id}
                className="grid grid-cols-1 gap-5 px-6 py-8 md:grid-cols-[270px_1fr] md:gap-10 md:px-9 md:py-9"
              >
                <div>
                  <h3 className="font-display text-[19px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                    {job.organization}
                  </h3>
                  <p className="mt-1.5 font-mono text-[13px] font-medium text-[#61767a] tabular-nums dark:text-[#98b6b9]">
                    {job.period}
                  </p>
                  <p className="mt-1 text-[13px] font-semibold text-[#0e747a] dark:text-[#4cc7ce]">
                    {job.engagementType}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3.5 font-sans text-[19px] font-bold leading-snug tracking-tight text-[#0c2226] dark:text-[#f0f9f9]">
                    {job.role}
                  </h4>
                  <ul className="list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.74] text-[#465b5f] marker:text-[#0e747a] dark:text-[#bdd2d4] dark:marker:text-[#3fb8bf]">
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
          <p className="prose-justify mt-6 text-[14px] leading-[1.7] text-[#61767a] dark:text-[#98b6b9]">
            <strong className="font-semibold text-[#0c2226] dark:text-[#e3f2f3]">
              {copy.projectMetricsPrefix}
            </strong>{' '}
            {PORTFOLIO_PROFILE.projectMetricsNote}
          </p>
        </div>
      </section>

      {/* CERTIFICATIONS & ASSESSMENTS — Dedicated Section */}
      <section
        id="certifications"
        className="border-b border-[#d5e6e8] bg-white py-20 transition-colors dark:border-[#1c4148] dark:bg-[#07171a] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-12 lg:max-w-[66ch]">
            <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.certKicker}
            </p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.certTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
              {copy.certLead}
            </p>
          </div>

          {PORTFOLIO_PROFILE.certifications[0] && (
            <article className="mb-5 flex flex-col justify-between gap-4 rounded-[8px] border border-[#0e747a]/20 bg-gradient-to-r from-[#0c2b2f] to-[#0e747a] p-7 text-white shadow-[0_18px_40px_-24px_rgba(12,34,38,0.45)] dark:border-[#1c4148] dark:from-[#0f2f34] dark:to-[#134c52] sm:flex-row sm:items-center sm:px-9 sm:py-8">
              <div>
                <p className="mb-2 flex items-center gap-3 text-[12.5px] font-semibold text-[#b8ecee]">
                  <span>{PORTFOLIO_PROFILE.certifications[0].issuer}</span>
                  <span className="text-white/30" aria-hidden="true">·</span>
                  <span className="font-mono text-[#d7f5f6] tabular-nums">01</span>
                </p>
                <h3 className="font-display text-[21px] font-bold leading-snug tracking-tight text-white sm:text-[24px]">
                  {PORTFOLIO_PROFILE.certifications[0].title}
                </h3>
              </div>
              {PORTFOLIO_PROFILE.certifications[0].detail && (
                <p className="shrink-0 font-mono text-[15px] font-semibold text-[#d7f5f6] tabular-nums sm:text-right sm:text-[17px]">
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
                  className={`flex flex-col justify-between rounded-[8px] border border-[#d5e6e8] bg-[#f9fcfc] p-6 transition-all duration-150 hover:border-[#0e747a]/45 hover:bg-white hover:shadow-[0_16px_36px_-24px_rgba(12,34,38,0.2)] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:hover:border-[#3fb8bf]/60 sm:p-7 ${
                    isWide ? 'md:col-span-2 md:flex-row md:items-center md:justify-between md:gap-8' : ''
                  }`}
                >
                  <div className={isWide ? 'min-w-0 flex-1' : ''}>
                    <div className="mb-3 flex items-baseline justify-between gap-3">
                      <span className="text-[12.5px] font-bold text-[#0e747a] dark:text-[#4cc7ce]">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[12px] text-[#7b9397] tabular-nums">
                        {String(index + 2).padStart(2, '0')}
                      </span>
                    </div>
                    <h3
                      className={`font-display font-bold leading-[1.35] text-[#0c2226] dark:text-[#f0f9f9] ${
                        isWide ? 'text-[20px] sm:text-[22px]' : 'text-[18px]'
                      }`}
                    >
                      {cert.certificateUrl ? (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-[#0e747a] hover:underline hover:underline-offset-4 dark:hover:text-[#56cbd2]"
                        >
                          {cert.title}
                        </a>
                      ) : (
                        cert.title
                      )}
                    </h3>
                    {(cert.issuedDate || cert.credentialId) && (
                      <p className="mt-2 font-mono text-[12px] text-[#61767a] dark:text-[#98b6b9]">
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
                          ? 'mt-5 shrink-0 border-t border-[#e2eeef] pt-3.5 dark:border-[#1c4148] md:mt-0 md:flex-col md:items-end md:border-t-0 md:border-l md:pl-8 md:pt-0'
                          : 'mt-5 border-t border-[#e2eeef] pt-3.5 dark:border-[#1c4148]'
                      }`}
                    >
                      <span className="font-mono text-[12.5px] font-medium text-[#61767a] dark:text-[#98b6b9]">
                        {cert.detail ?? ''}
                      </span>
                      {cert.certificateUrl && (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-bold text-[#0e747a] underline-offset-4 transition-colors hover:underline dark:text-[#4cc7ce]"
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

          <p className="prose-justify mt-10 border-t border-[#d5e6e8] pt-6 text-[15px] leading-[1.72] text-[#465b5f] dark:border-[#1c4148] dark:text-[#bdd2d4]">
            <strong className="font-semibold text-[#0c2226] dark:text-[#f0f9f9]">
              {copy.additionalPrefix}
            </strong>{' '}
            {PORTFOLIO_PROFILE.certificationsNote}
          </p>
        </div>
      </section>

      {/* EDUCATION — Dedicated Section */}
      <section
        id="education"
        className="band-icy-wash border-b border-[#d5e6e8] py-20 transition-colors dark:border-[#1c4148] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-12 lg:max-w-[66ch]">
            <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.eduKicker}
            </p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.eduTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
              {copy.eduLead}
            </p>
          </div>

          <div className="divide-y divide-[#e2eeef] overflow-hidden rounded-[8px] border border-white bg-white shadow-[0_18px_46px_-28px_rgba(12,34,38,0.18)] dark:divide-[#1c4148] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none">
            {PORTFOLIO_PROFILE.education.map((item) => (
              <article
                key={item.degree}
                className="grid grid-cols-1 gap-3 px-6 py-8 sm:px-9 sm:py-9 md:grid-cols-[220px_1fr] md:items-baseline md:gap-10"
              >
                <span className="font-mono text-[14.5px] font-semibold text-[#0e747a] tabular-nums dark:text-[#4cc7ce]">
                  {item.period}
                </span>
                <div>
                  <h3 className="font-display text-[21px] font-bold tracking-tight text-[#0c2226] dark:text-[#f0f9f9]">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-[15.5px] font-medium text-[#465b5f] dark:text-[#bdd2d4]">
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
        className="bg-white py-20 transition-colors dark:bg-[#07171a] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
          <div className="mb-12 lg:max-w-[66ch]">
            <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.langKicker}
            </p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.langTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
              {copy.langLead}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PORTFOLIO_PROFILE.languages.map((langItem) => (
              <article
                key={langItem.language}
                className="rounded-[8px] border border-[#d5e6e8] bg-[#f9fcfc] p-8 dark:border-[#1c4148] dark:bg-[#0f2a2f]"
              >
                <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-[#e2eeef] pb-4 dark:border-[#1c4148]">
                  <h3 className="font-display text-[25px] font-bold tracking-tight text-[#0c2226] dark:text-[#f0f9f9]">
                    {langItem.language}
                  </h3>
                  <span className="text-[13px] font-bold text-[#0e747a] uppercase tracking-[0.05em] dark:text-[#4cc7ce]">
                    {langItem.level}
                  </span>
                </div>
                <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
                  {langItem.scope}.
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-[8px] border border-[#d5e6e8] bg-white shadow-[0_14px_34px_-22px_rgba(12,34,38,0.14)] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none">
            <h3 className="border-b border-[#d5e6e8] bg-[#f0f7f8] px-6 py-4 text-[12.5px] font-bold tracking-[0.08em] text-[#0c2226] uppercase dark:border-[#1c4148] dark:bg-[#13343a] dark:text-[#f0f9f9]">
              {copy.regionalMatrixLabel}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-[#d5e6e8] bg-[#f7fbfb] text-[11.5px] font-bold tracking-[0.06em] text-[#61767a] uppercase dark:border-[#1c4148] dark:bg-[#0b2125] dark:text-[#98b6b9]">
                    <th className="w-[24%] px-6 py-3.5 whitespace-nowrap">
                      {copy.colVariant}
                    </th>
                    <th className="w-[15%] border-l border-[#e2eeef] px-6 py-3.5 text-center whitespace-nowrap dark:border-[#1c4148]">
                      {copy.colLevel}
                    </th>
                    <th className="w-[61%] border-l border-[#e2eeef] px-6 py-3.5 dark:border-[#1c4148]">
                      {copy.colScope}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2eeef] dark:divide-[#1c4148]">
                  {REGIONAL_LANGUAGE_MATRIX.map((row) => (
                    <tr
                      key={row.variant}
                      className="even:bg-[#f9fcfc] transition-colors hover:bg-[#edf6f7]/60 dark:even:bg-[#0b2125]/45 dark:hover:bg-[#13343a]/55"
                    >
                      <td className="px-6 py-4 font-semibold text-[#0c2226] whitespace-nowrap dark:text-[#f0f9f9]">
                        {lang === 'bn' ? row.variantBn : row.variant}
                      </td>
                      <td className="border-l border-[#e2eeef] px-6 py-4 text-center whitespace-nowrap dark:border-[#1c4148]">
                        <span className="inline-flex items-center rounded-[4px] border border-[#0e747a]/25 bg-[#e9f5f5] px-2.5 py-0.5 text-[12px] font-semibold text-[#0e747a] dark:border-[#3fb8bf]/35 dark:bg-[#11373e] dark:text-[#56cbd2]">
                          {lang === 'bn' ? row.proficiencyBn : row.proficiency}
                        </span>
                      </td>
                      <td className="prose-justify border-l border-[#e2eeef] px-6 py-4 leading-[1.66] text-[#465b5f] dark:border-[#1c4148] dark:text-[#bdd2d4]">
                        {lang === 'bn' ? row.focusBn : row.focus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-14 border-t border-[#d5e6e8] pt-10 dark:border-[#1c4148]">
            <h3 className="mb-7 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.areaOfInterest}
            </h3>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              {PORTFOLIO_PROFILE.interestGroups.map((group) => (
                <div
                  key={group.id}
                  className="border-t border-[#d5e6e8] pt-5 dark:border-[#1c4148]"
                >
                  <h4 className="mb-3.5 font-display text-[19px] font-bold leading-snug text-[#0c2226] dark:text-[#f0f9f9]">
                    {group.title}
                  </h4>
                  <ul className="list-disc space-y-2 pl-4 text-[14.5px] leading-[1.66] text-[#465b5f] marker:text-[#0e747a]/70 dark:text-[#bdd2d4] dark:marker:text-[#3fb8bf]/80">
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

      {/* CONTACT — Reference split: Left form + Right circular teal-halo portrait */}
      <section
        id="contact"
        className="hero-icy-wash overflow-hidden border-t border-[#d5e6e8] py-20 text-[#0c2226] dark:border-[#1c4148] dark:text-[#f0f9f9] lg:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-12 xl:px-14">
          <div>
            <p className="kicker-dash mb-3">{copy.contactKicker}</p>
            <h2 className="ref-h2 mb-4 text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-balance sm:text-[42px]">
              {copy.contactTitle}
            </h2>
            <p className="prose-justify mb-7 max-w-[58ch] text-[15px] leading-[1.78] text-[#52696d] dark:text-[#bdd2d4] sm:text-[15.5px]">
              {copy.contactLead}
            </p>
            <ContactForm lang={lang} />
          </div>

          <div className="relative mx-auto flex w-full max-w-[380px] flex-col items-center sm:max-w-[430px]">
            <div className="relative flex w-full items-center justify-center py-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full border-[22px] border-white/65 dark:border-[#3fb8bf]/12"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full bg-gradient-to-br from-[#c3e2e5]/90 via-[#e8f4f5]/80 to-white/95 dark:from-[#123d44] dark:via-[#0d2d32] dark:to-[#091e22]"
              />
              <div className="relative z-10 aspect-square w-[82%] overflow-hidden rounded-full border-[6px] border-white bg-[#e4f2f3] shadow-[0_26px_60px_-26px_rgba(12,34,38,0.28)] dark:border-[#1c4148] dark:bg-[#0b2125]">
                {contactPortraitFailed ? (
                  <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#0c2b2f] to-[#0e747a] text-white">
                    <span className="font-display text-5xl font-bold">
                      {PORTFOLIO_PROFILE.initials}
                    </span>
                  </div>
                ) : (
                  <img
                    src={contactPortraitSrc}
                    alt={`${PORTFOLIO_PROFILE.name} — Contact`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setContactPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>
            </div>

            <div className="ref-card-shadow relative z-20 mt-4 w-full rounded-[8px] border border-white bg-white/95 p-5 dark:border-[#1c4148] dark:bg-[#0f2a2f]">
              <div className="flex items-center justify-between gap-2 border-b border-[#e4eff0] pb-3 dark:border-[#1c4148]">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-[14px] font-semibold text-[#0c2226] hover:text-[#0e747a] dark:text-[#f0f9f9] dark:hover:text-[#56cbd2]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0e747a] dark:text-[#3fb8bf]" aria-hidden="true" />
                  <span className="truncate">{PORTFOLIO_PROFILE.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[30px] shrink-0 cursor-pointer items-center gap-1 rounded-[4px] border border-[#0e747a]/30 bg-[#f4fafa] px-2.5 py-1 text-[11px] font-bold text-[#0e747a] hover:bg-[#0e747a] hover:text-white dark:border-[#3fb8bf]/40 dark:bg-[#0b2125] dark:text-[#56cbd2]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{copy.copy}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[13px] font-medium text-[#465b5f] dark:text-[#bdd2d4]">
                <a
                  href={PORTFOLIO_PROFILE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-[#0e747a] dark:hover:text-[#56cbd2]"
                >
                  <MessageCircle className="h-4 w-4 text-[#0e747a] dark:text-[#3fb8bf]" aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.contact.whatsappDisplay}</span>
                </a>
                <a
                  href={PORTFOLIO_PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0e747a] dark:hover:text-[#56cbd2]"
                >
                  <Linkedin className="h-4 w-4 text-[#0e747a] dark:text-[#3fb8bf]" aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.contact.linkedinDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reference 2-tier Footer: clean white pre-footer + solid deep-teal copyright bar */}
      <footer className="no-print border-t border-[#e2eeef] bg-white transition-colors dark:border-[#1c4148] dark:bg-[#07171a]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr_0.8fr] lg:px-12 xl:px-14">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#0c2b2f] font-display text-[13px] font-bold text-white dark:bg-[#0e747a]">
                {PORTFOLIO_PROFILE.initials}
              </span>
              <span className="font-sans text-[16px] font-extrabold tracking-[-0.02em] text-[#0c2b2f] dark:text-[#f0f9f9]">
                {PORTFOLIO_PROFILE.name}
              </span>
            </a>
            <p className="mt-3 max-w-[44ch] text-[13.5px] leading-[1.7] text-[#52696d] dark:text-[#98b6b9]">
              {copy.availabilityLine} · {PORTFOLIO_PROFILE.contact.location} · {PORTFOLIO_PROFILE.contact.arrangement}
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-sans text-[13.5px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
              Contact Details
            </h3>
            <ul className="space-y-2 text-[13.5px] text-[#52696d] dark:text-[#bdd2d4]">
              <li className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#0e747a] dark:text-[#4cc7ce]" aria-hidden="true" />
                <a
                  href={PORTFOLIO_PROFILE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono tabular-nums hover:text-[#0e747a] dark:hover:text-[#56cbd2]"
                >
                  {PORTFOLIO_PROFILE.contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#0e747a] dark:text-[#4cc7ce]" aria-hidden="true" />
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                  className="hover:text-[#0e747a] dark:hover:text-[#56cbd2]"
                >
                  {PORTFOLIO_PROFILE.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin className="h-3.5 w-3.5 shrink-0 text-[#0e747a] dark:text-[#4cc7ce]" aria-hidden="true" />
                <a
                  href={PORTFOLIO_PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0e747a] dark:hover:text-[#56cbd2]"
                >
                  {PORTFOLIO_PROFILE.contact.linkedinDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start md:items-end md:justify-between">
            <a
              href={PORTFOLIO_PROFILE.contact.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] font-semibold text-[#0e747a] hover:underline dark:text-[#4dd0d7]"
            >
              {PORTFOLIO_PROFILE.contact.portfolioDisplay}
            </a>
            <a
              href="#top"
              className="mt-4 inline-flex items-center gap-1.5 rounded-[4px] border border-[#0e747a]/30 bg-[#f4fafa] px-4 py-2 text-[12px] font-bold text-[#0e747a] transition-colors hover:bg-[#0e747a] hover:text-white dark:border-[#3fb8bf]/40 dark:bg-[#0f2a2f] dark:text-[#56cbd2]"
            >
              <span>{copy.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="bg-[#0e747a] py-3.5 text-center text-[12.5px] font-medium text-[#e6f7f8] dark:bg-[#051114] dark:text-[#98b6b9]">
          © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} · All Rights Reserved
        </div>
      </footer>
    </>
  );
}
