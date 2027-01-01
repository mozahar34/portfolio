import { useState } from 'react';
import {
  Download,
  Eye,
  FileText,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  UI_COPY,
  buildSampleQaRubricText,
  type Locale,
} from '../data/portfolioData';
import {
  downloadResumePdf,
  getResumePdfHref,
} from '../utils/downloadResume';

interface HeroSectionProps {
  lang: Locale;
  onChangeLang: (lang: Locale) => void;
  onOpenResume: () => void;
}

export function HeroSection({
  lang,
  onChangeLang,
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

  const resumePdfHref = getResumePdfHref(PORTFOLIO_PROFILE.resumePdfUrl);

  const handleDownloadResume = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    void downloadResumePdf(resumePdfHref, PORTFOLIO_PROFILE.resumePdfFilename);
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
    <section
      id="top"
      className="hero-icy-wash relative overflow-hidden transition-colors"
    >
      {/* Signature geometric circular ring motifs from the reference hero */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-[7%] hidden h-12 w-12 rounded-full border-[3.5px] border-white/75 lg:block dark:border-[#3fb8bf]/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[46%] hidden h-9 w-9 rounded-full bg-[#0e747a]/10 lg:block dark:bg-[#3fb8bf]/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 hidden h-96 w-96 rounded-full border-[30px] border-white/35 lg:block dark:border-[#3fb8bf]/8"
      />

      {/* Mobile language switch since desktop navbar houses EN/বাং */}
      <div className="relative z-10 flex justify-end px-5 pt-4 sm:hidden">
        <div
          role="group"
          aria-label="Language switch"
          className="inline-flex items-center rounded-[4px] border border-[#c9dfe1] bg-white/90 p-0.5 dark:border-[#1c4148] dark:bg-[#0b2125]"
        >
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            aria-pressed={lang === 'en'}
            className={`min-h-[28px] cursor-pointer rounded-[3px] px-2.5 text-[11px] font-bold ${
              lang === 'en'
                ? 'bg-[#0e747a] text-white'
                : 'text-[#465b5f] dark:text-[#bdd2d4]'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('bn')}
            aria-pressed={lang === 'bn'}
            className={`min-h-[28px] cursor-pointer rounded-[3px] px-2.5 text-[11px] font-bold ${
              lang === 'bn'
                ? 'bg-[#0e747a] text-white'
                : 'text-[#465b5f] dark:text-[#bdd2d4]'
            }`}
          >
            বাংলা
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 pt-10 pb-16 sm:px-8 lg:min-h-[600px] lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:px-12 lg:py-16 xl:px-14">
        <div className="flex min-w-0 flex-col justify-center">
          <p className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-[#465b5f] dark:text-[#9ec2c5]">
            <span>{PORTFOLIO_PROFILE.contact.location}</span>
            <span className="text-[#0e747a]/40" aria-hidden="true">·</span>
            <span>{PORTFOLIO_PROFILE.contact.arrangement}</span>
            <span className="text-[#0e747a]/40" aria-hidden="true">·</span>
            <span className="font-semibold text-[#0e747a] dark:text-[#4dd0d7]">
              {copy.availabilityLine}
            </span>
          </p>

          {/* Exact reference Hero H1 rhythm: dark "Hello, I'm" + teal Playfair name */}
          <h1 className="mb-3 font-display text-[36px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0c2226] dark:text-[#f0f9f9] sm:text-[46px] lg:text-[52px]">
            <span className="block sm:inline">
              {lang === 'bn' ? 'হ্যালো, আমি ' : "Hello, I'm"}
            </span>
            <span className="block text-[#0e747a] dark:text-[#4dd0d7]">
              {PORTFOLIO_PROFILE.name}
            </span>
          </h1>

          {/* Teal Playfair role subtitle echoing "Web Developer" in reference */}
          <p className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-display text-[19px] font-bold leading-snug text-[#0e747a] dark:text-[#56cbd2] sm:text-[23px]">
            {PORTFOLIO_PROFILE.headlineRoles.map((role, idx) => (
              <span key={role} className="inline-flex items-center gap-2.5">
                <span>
                  {role
                    .toLowerCase()
                    .replace(/\b\w/g, (ch) => ch.toUpperCase())
                    .replace(/\bAi\b/g, 'AI')
                    .replace(/\bQa\b/g, 'QA')
                    .replace(/\bLlm\b/g, 'LLM')}
                </span>
                {idx < PORTFOLIO_PROFILE.headlineRoles.length - 1 && (
                  <span className="text-[#0e747a]/45" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>

          <p className="prose-justify mb-8 max-w-[58ch] text-[15px] leading-[1.78] text-[#52696d] dark:text-[#bdd2d4] sm:text-[15.5px]">
            {copy.leadSummary}
          </p>

          {/* Reference button pairing: Outlined teal first + Solid teal second */}
          <div className="mb-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border-[1.5px] border-[#0e747a] bg-transparent px-6 py-2.5 text-[12px] font-bold tracking-[0.08em] text-[#0e747a] uppercase transition-colors duration-150 hover:bg-[#0e747a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a] dark:border-[#3fb8bf] dark:text-[#56cbd2] dark:hover:bg-[#3fb8bf] dark:hover:text-[#07171a]"
            >
              <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.previewResume}</span>
            </button>

            <a
              href={resumePdfHref}
              download={PORTFOLIO_PROFILE.resumePdfFilename}
              onClick={handleDownloadResume}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-[#0e747a] px-7 py-2.5 text-[12px] font-bold tracking-[0.08em] text-white uppercase shadow-[0_10px_24px_-12px_rgba(14,116,122,0.55)] transition-colors duration-150 hover:bg-[#0b5b60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a] dark:bg-[#198f96] dark:hover:bg-[#23a3aa]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.downloadResume}</span>
            </a>

            <button
              type="button"
              onClick={handleDownloadRubric}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap px-2 py-2 text-[12.5px] font-semibold text-[#0e747a] underline decoration-[#0e747a]/35 underline-offset-4 transition-colors hover:decoration-[#0e747a] dark:text-[#56cbd2]"
            >
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.sampleRubricBtn}</span>
            </button>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#52696d] dark:text-[#a8c4c7]">
            <a
              href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0e747a] dark:hover:text-[#56cbd2]"
            >
              <Mail className="h-3.5 w-3.5 text-[#0e747a] dark:text-[#3fb8bf]" aria-hidden="true" />
              <span>{PORTFOLIO_PROFILE.contact.email}</span>
            </a>

            <a
              href={PORTFOLIO_PROFILE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0e747a] dark:hover:text-[#56cbd2]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#0e747a] dark:text-[#3fb8bf]" aria-hidden="true" />
              <span className="font-mono text-[12.5px] tabular-nums">
                {PORTFOLIO_PROFILE.contact.whatsappDisplay}
              </span>
            </a>

            <a
              href={PORTFOLIO_PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0e747a] dark:hover:text-[#56cbd2]"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#0e747a] dark:text-[#3fb8bf]" aria-hidden="true" />
              <span>{PORTFOLIO_PROFILE.contact.linkedinDisplay}</span>
            </a>
          </div>
        </div>

        {/* Right: Signature large circular portrait surrounded by thick translucent white ring */}
        <div className="relative order-first mx-auto flex w-full max-w-[350px] items-center justify-center sm:max-w-[430px] lg:order-last lg:ml-auto lg:mr-0 lg:max-w-[485px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full border-[26px] border-white/60 sm:-inset-9 sm:border-[34px] dark:border-[#3fb8bf]/12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-[#c3e2e5]/90 via-[#e8f4f5]/80 to-white/95 dark:from-[#123d44] dark:via-[#0d2d32] dark:to-[#091e22]"
          />

          <figure className="relative z-10 w-full overflow-hidden rounded-full border-[6px] border-white bg-[#e4f2f3] shadow-[0_28px_70px_-28px_rgba(12,34,38,0.28)] dark:border-[#1c4148] dark:bg-[#0b2125] dark:shadow-[0_28px_68px_-26px_rgba(0,0,0,0.68)]">
            {imgStage === 'failed' ? (
              <div
                role="img"
                aria-label={PORTFOLIO_PROFILE.name}
                className="grid aspect-square w-full place-items-center rounded-full bg-gradient-to-br from-[#0c2226] to-[#0e747a] text-white"
              >
                <div className="text-center">
                  <span className="font-display block text-5xl font-bold tracking-tight">
                    {PORTFOLIO_PROFILE.initials}
                  </span>
                  <span className="mt-2 block text-sm font-medium text-[#d5f0f1]">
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
                className="block aspect-square h-auto w-full rounded-full bg-[#e6f3f4] object-cover object-top dark:bg-[#0b2125]"
              />
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
