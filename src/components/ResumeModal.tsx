import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { PORTFOLIO_PROFILE, UI_COPY, type Locale } from '../data/portfolioData';
import { CV_DATA } from '../data/cvData';
import {
  downloadResumePdf,
  getResumePdfHref,
} from '../utils/downloadResume';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: Locale;
}

export function ResumeModal({ isOpen, onClose, lang = 'en' }: ResumeModalProps) {
  const copy = UI_COPY[lang];
  const resumePdfHref = getResumePdfHref(PORTFOLIO_PROFILE.resumePdfUrl);

  const handleDownloadPdf = (event?: React.MouseEvent<HTMLAnchorElement>) => {
    if (event) {
      event.preventDefault();
    }
    void downloadResumePdf(resumePdfHref, PORTFOLIO_PROFILE.resumePdfFilename);
  };
  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add('resume-print-active');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('resume-print-active');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="print-only-modal fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-xs sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="print-sheet w-full max-w-[840px] rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-t-xl border-b border-slate-200 bg-[#f6f8fb] px-6 py-4">
          <h2
            id="resume-modal-title"
            className="font-sans text-[17px] font-bold text-[#0b1f3a]"
          >
            Resume — {PORTFOLIO_PROFILE.name}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={resumePdfHref}
              download={PORTFOLIO_PROFILE.resumePdfFilename}
              onClick={handleDownloadPdf}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-md bg-[#1d4ed8] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e40af]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.downloadResume}</span>
            </a>
            <button
              type="button"
              onClick={() => handleDownloadPdf()}
              aria-label="Download Preview Resume PDF (Print)"
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0b1f3a] transition-colors hover:border-[#0b1f3a]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0b1f3a]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="print-body space-y-6 p-6 text-slate-700 sm:p-8">
          <header className="border-b-2 border-[#0b1f3a] pb-4 text-center">
            <h3 className="font-sans text-2xl font-bold tracking-tight text-[#0b1f3a]">
              {CV_DATA.name}
            </h3>
            <p className="mt-1.5 text-[13.5px] font-semibold tracking-[0.02em] text-[#1d4ed8]">
              {CV_DATA.headline}
            </p>
            <p className="mt-1.5 text-[12.5px] text-slate-600">
              {PORTFOLIO_PROFILE.contact.location} |{' '}
              <a
                href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                className="text-slate-700 hover:underline"
              >
                {PORTFOLIO_PROFILE.contact.email}
              </a>{' '}
              | {PORTFOLIO_PROFILE.contact.whatsappDisplay}
            </p>
            <p className="mt-0.5 text-[12.5px] text-slate-600">
              LinkedIn:{' '}
              <a
                href={PORTFOLIO_PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 hover:underline"
              >
                {PORTFOLIO_PROFILE.contact.linkedinDisplay}
              </a>{' '}
              | Portfolio:{' '}
              <a
                href={CV_DATA.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0b1f3a] hover:underline"
              >
                {CV_DATA.portfolioUrl}
              </a>
            </p>
          </header>

          <div>
            <h4 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold tracking-[0.08em] text-[#0b1f3a]">
              PROFESSIONAL SUMMARY
            </h4>
            <p className="prose-justify text-[13px] leading-[1.68]">
              {CV_DATA.summary}
            </p>
          </div>

          <div>
            <h4 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold tracking-[0.08em] text-[#0b1f3a]">
              CORE SKILLS
            </h4>
            <div className="space-y-1.5 text-[12.5px] leading-[1.65]">
              {CV_DATA.skillGroups.map((group) => (
                <p key={group.id} className="prose-justify">
                  <strong className="font-bold text-[#0b1f3a]">
                    {group.title}:
                  </strong>{' '}
                  {group.description}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 border-b border-slate-300 pb-1 text-xs font-bold tracking-[0.08em] text-[#0b1f3a]">
              PROFESSIONAL EXPERIENCE
            </h4>
            <div className="space-y-4">
              {CV_DATA.experiences.map((job) => (
                <div key={job.id} className="print-block">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
                    <strong className="text-[#0b1f3a]">
                      {job.role} | {job.organization} | {job.engagementType}
                    </strong>
                    <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[12.5px] leading-[1.65]">
                    {job.highlights.map((h) => (
                      <li key={h} className="prose-justify">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="print-block">
            <h4 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold tracking-[0.08em] text-[#0b1f3a]">
              SELECTED CERTIFICATIONS &amp; ASSESSMENTS
            </h4>
            <ul className="list-disc space-y-1 pl-5 text-[12.5px] leading-[1.6]">
              {PORTFOLIO_PROFILE.certifications.map((c) => (
                <li key={`${c.issuer}-${c.title}`}>
                  <strong className="text-[#0b1f3a]">{c.issuer}</strong> —{' '}
                  {c.title}
                  {c.detail ? ` (${c.detail})` : ''}
                </li>
              ))}
            </ul>
            <p className="prose-justify mt-2 text-xs italic text-slate-600">
              <strong className="not-italic text-[#0b1f3a]">Additional:</strong>{' '}
              {PORTFOLIO_PROFILE.certificationsNote}
            </p>
          </div>

          <div className="print-block">
            <h4 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold tracking-[0.08em] text-[#0b1f3a]">
              EDUCATION
            </h4>
            <ul className="space-y-1.5 text-[12.5px]">
              {PORTFOLIO_PROFILE.education.map((edu) => (
                <li
                  key={edu.degree}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <span>
                    <strong className="text-[#0b1f3a]">{edu.degree}</strong> |{' '}
                    {edu.institution}
                  </span>
                  <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                    {edu.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="print-block">
            <h4 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold tracking-[0.08em] text-[#0b1f3a]">
              LANGUAGES
            </h4>
            <ul className="space-y-1 text-[12.5px]">
              {PORTFOLIO_PROFILE.languages.map((lang) => (
                <li key={lang.language} className="prose-justify">
                  <strong className="text-[#0b1f3a]">{lang.language}:</strong>{' '}
                  {lang.level}; {lang.scope.charAt(0).toLowerCase() + lang.scope.slice(1)}.
                </li>
              ))}
            </ul>
          </div>

          <div className="print-block">
            <h4 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold tracking-[0.08em] text-[#0b1f3a]">
              SELECTED WEB PROJECT
            </h4>
            <p className="prose-justify text-[12.5px] leading-[1.55]">
              <strong className="text-[#0b1f3a]">
                {CV_DATA.selectedProject.name} — {CV_DATA.selectedProject.subtitle}
              </strong>{' '}
              (
              <a
                href={CV_DATA.selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1d4ed8] hover:underline"
              >
                {CV_DATA.selectedProject.url}
              </a>
              ): {CV_DATA.selectedProject.description}
            </p>
          </div>

          <div className="print-block">
            <h4 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold tracking-[0.08em] text-[#0b1f3a]">
              WORK AVAILABILITY
            </h4>
            <p className="text-[12.5px] font-medium text-slate-700">
              {CV_DATA.availabilityLine}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
