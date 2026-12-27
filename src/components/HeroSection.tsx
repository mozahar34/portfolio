import { useState } from 'react';
import {
  Download,
  Eye,
  FileText,
  Linkedin,
  Mail,
  MessageCircle,
  Moon,
  Sun,
} from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  UI_COPY,
  buildSampleQaRubricText,
  type Locale,
} from '../data/portfolioData';
import type { ThemeMode } from '../App';

interface HeroSectionProps {
  lang: Locale;
  theme: ThemeMode;
  onChangeLang: (lang: Locale) => void;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function HeroSection({
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
  onOpenResume,
}: HeroSectionProps) {
  const copy = UI_COPY[lang];
  const [imgStage, setImgStage] = useState<'primary' | 'fallback' | 'failed'>(
    'primary'
  );

  const rawImgSrc =
    imgStage === 'primary'
      ? PORTFOLIO_PROFILE.portraitPrimarySrc
      : PORTFOLIO_PROFILE.portraitFallbackSrc;
  const imgSrc = `${import.meta.env.BASE_URL}${rawImgSrc.replace(/^\.\//, '')}?v=2`;

  const resumePdfHref = `${import.meta.env.BASE_URL}${PORTFOLIO_PROFILE.resumePdfUrl.replace(/^\.\//, '')}`;

  const handleDownloadResume = async (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    try {
      const response = await fetch(resumePdfHref, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const buffer = await response.arrayBuffer();
      const header = new TextDecoder('latin1').decode(
        new Uint8Array(buffer.slice(0, 5))
      );
      if (header !== '%PDF-') {
        throw new Error('Invalid PDF header');
      }
      const blob = new Blob([buffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = PORTFOLIO_PROFILE.resumePdfFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch {
      const a = document.createElement('a');
      a.href = resumePdfHref;
      a.download = PORTFOLIO_PROFILE.resumePdfFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

  const handleDownloadRubric = () => {
    const content = buildSampleQaRubricText(lang);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      lang === 'bn'
        ? 'Md_Mozaharul_Islam_Sample_QA_Rubric_BN.txt'
        : 'Md_Mozaharul_Islam_Sample_QA_Rubric.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <>
      <section
        id="top"
        className="border-b border-slate-200 bg-[#fafbfd] transition-colors dark:border-slate-800 dark:bg-[#0c1a2e]"
      >
        <div className="mx-auto max-w-[1440px] px-5 pt-4 sm:px-8 lg:px-12 xl:px-14">
          <div className="flex items-center justify-end gap-3 border-b border-slate-200/70 pb-3 dark:border-slate-800">
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center rounded-md border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-[#07111f]"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[32px] cursor-pointer whitespace-nowrap rounded px-3 text-xs font-semibold transition-colors ${
                  lang === 'en'
                    ? 'bg-[#0b1f3a] text-white dark:bg-blue-600'
                    : 'text-slate-600 hover:text-[#0b1f3a] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('bn')}
                aria-pressed={lang === 'bn'}
                className={`min-h-[32px] cursor-pointer whitespace-nowrap rounded px-3 text-xs font-semibold transition-colors ${
                  lang === 'bn'
                    ? 'bg-[#0b1f3a] text-white dark:bg-blue-600'
                    : 'text-slate-600 hover:text-[#0b1f3a] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0b1f3a] transition-colors hover:border-slate-400 dark:border-slate-700 dark:bg-[#07111f] dark:text-slate-100 dark:hover:border-slate-500"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.switchToLight}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.switchToDark}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 pt-8 pb-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-12 lg:py-12 xl:px-14">
          <div className="flex min-w-0 flex-col justify-center">
            <p className="mb-4 text-[14px] font-medium tracking-wide text-slate-600 dark:text-slate-300">
              <span>{PORTFOLIO_PROFILE.contact.location}</span>
              <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span>{PORTFOLIO_PROFILE.contact.arrangement}</span>
              <span className="mx-2 text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span className="font-semibold text-[#166534] dark:text-emerald-400">
                {copy.availabilityLine}
              </span>
            </p>

            <h1 className="mb-4 font-display text-4xl font-extrabold tracking-[-0.03em] text-[#0b1f3a] text-balance dark:text-white sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
              {PORTFOLIO_PROFILE.name}
            </h1>

            <div className="mb-6 overflow-hidden">
              <p className="-ml-5 flex flex-wrap items-center gap-y-1 text-[14.5px] font-semibold leading-relaxed tracking-[0.02em] text-[#1d4ed8] dark:text-blue-400 sm:text-[15.5px]">
                {PORTFOLIO_PROFILE.headlineRoles.map((role) => (
                  <span key={role} className="inline-flex items-center whitespace-nowrap">
                    <span
                      className="inline-block w-5 text-center font-normal text-slate-300 dark:text-slate-600"
                      aria-hidden="true"
                    >
                      |
                    </span>
                    <span>{role}</span>
                  </span>
                ))}
              </p>
            </div>

            <p className="prose-justify mb-8 w-full text-[16.5px] leading-[1.76] text-slate-600 dark:text-slate-300 sm:text-[17.5px]">
              {copy.leadSummary}
            </p>

            <div className="mb-8 flex flex-wrap items-center gap-3.5">
              <a
                href={resumePdfHref}
                download={PORTFOLIO_PROFILE.resumePdfFilename}
                onClick={handleDownloadResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1d4ed8] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.downloadResume}</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1f3a] transition-colors duration-150 hover:border-[#0b1f3a] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:border-slate-700 dark:bg-[#07111f] dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-900"
              >
                <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.previewResume}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadRubric}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1f3a] transition-colors duration-150 hover:border-[#1d4ed8] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] dark:border-slate-700 dark:bg-[#07111f] dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-400"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.sampleRubricBtn}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-slate-200 pt-5 text-[13.5px] font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#1d4ed8] dark:hover:text-blue-400"
              >
                <Mail className="h-4 w-4 text-[#0b1f3a] dark:text-blue-400" aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.contact.email}</span>
              </a>

              <a
                href={PORTFOLIO_PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#1d4ed8] dark:hover:text-blue-400"
              >
                <MessageCircle className="h-4 w-4 text-[#0b1f3a] dark:text-blue-400" aria-hidden="true" />
                <span className="font-mono text-[13px] tabular-nums">
                  {PORTFOLIO_PROFILE.contact.whatsappDisplay}
                </span>
              </a>

              <a
                href={PORTFOLIO_PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#1d4ed8] dark:hover:text-blue-400"
              >
                <Linkedin className="h-4 w-4 text-[#0b1f3a] dark:text-blue-400" aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.contact.linkedinDisplay}</span>
              </a>
            </div>
          </div>

          <div className="order-first mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:order-last lg:ml-auto lg:mr-0 lg:max-w-[460px] xl:max-w-[500px]">
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2.5 shadow-[0_24px_60px_-28px_rgba(11,31,58,0.28)] dark:border-slate-700 dark:bg-[#07111f] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)]">
              {imgStage === 'failed' ? (
                <div
                  role="img"
                  aria-label={PORTFOLIO_PROFILE.name}
                  className="grid aspect-square w-full place-items-center rounded-lg bg-gradient-to-br from-[#0b1f3a] to-[#1d4ed8] text-white"
                >
                  <div className="text-center">
                    <span className="font-display block text-5xl font-extrabold tracking-tight">
                      {PORTFOLIO_PROFILE.initials}
                    </span>
                    <span className="mt-2 block text-sm font-medium text-slate-200">
                      {PORTFOLIO_PROFILE.name}
                    </span>
                  </div>
                </div>
              ) : (
                <img
                  src={imgSrc}
                  alt={`${PORTFOLIO_PROFILE.name} — Portrait`}
                  width={1200}
                  height={1200}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (imgStage === 'primary') {
                      setImgStage('fallback');
                    } else {
                      setImgStage('failed');
                    }
                  }}
                  className="block aspect-square h-auto w-full rounded-lg bg-slate-50 object-cover object-top dark:bg-slate-900"
                />
              )}
            </figure>
          </div>
        </div>
      </section>

      <section
        aria-label="Career metrics"
        className="bg-[#0b1f3a] text-white dark:border-b dark:border-slate-800 dark:bg-[#050d18]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4">
          {copy.metrics.map((metric, idx) => (
            <div
              key={metric.value}
              className={`border-white/15 px-5 py-6 sm:px-8 sm:py-7 ${
                idx < 2 ? 'border-b md:border-b-0' : ''
              } ${idx % 2 === 0 ? 'border-r' : ''} ${
                idx < 3 ? 'md:border-r' : 'md:border-r-0'
              }`}
            >
              <strong className="font-mono block text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-[26px]">
                {metric.value}
              </strong>
              <span className="mt-1.5 block text-[14px] leading-snug text-slate-300">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
