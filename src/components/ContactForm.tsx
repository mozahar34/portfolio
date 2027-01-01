import { useState, type FormEvent } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import {
  UI_COPY,
  buildContactMailtoUrl,
  formatContactMessage,
  validateContactForm,
  type ContactFormErrors,
  type Locale,
} from '../data/portfolioData';

interface ContactFormProps {
  lang: Locale;
}

const ENGAGEMENT_OPTIONS = [
  'RLHF & LLM Evaluation',
  'Bengali Localization & QA',
  'Audio / Transcription QA',
  'Multimodal Data Annotation',
  'General Inquiry',
];

export function ContactForm({ lang }: ContactFormProps) {
  const copy = UI_COPY[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [engagement, setEngagement] = useState(ENGAGEMENT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [lastSubmitAt, setLastSubmitAt] = useState(0);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (honeypot.trim().length > 0) {
      return;
    }
    const now = Date.now();
    if (now - lastSubmitAt < 3000) {
      return;
    }
    const values = { name, email, engagement, message };
    const nextErrors = validateContactForm(values, lang);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    setLastSubmitAt(now);
    const mailtoUrl = buildContactMailtoUrl(values);
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const handleCopyMessage = async () => {
    if (honeypot.trim().length > 0) {
      return;
    }
    const values = { name, email, engagement, message };
    const nextErrors = validateContactForm(values, lang);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    const text = formatContactMessage(values);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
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
        setCopiedMsg(true);
        window.setTimeout(() => setCopiedMsg(false), 2200);
      } catch {
        setCopiedMsg(false);
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="ref-card-shadow rounded-[8px] border border-[#e6f1f2] bg-white p-6 dark:border-[#1c4148] dark:bg-[#0f2a2f] sm:p-8"
      aria-label={copy.formTitle}
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input
          id="cf-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>
      <h3 className="font-display text-[22px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
        {copy.formTitle}
      </h3>
      <p className="prose-justify mt-1.5 mb-6 text-[13.5px] leading-relaxed text-[#61767a] dark:text-[#98b6b9]">
        {copy.formSubtitle}
      </p>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="cf-name"
              className="mb-1.5 block text-[12.5px] font-semibold text-[#0c2226] dark:text-[#e3f2f3]"
            >
              {copy.formName}
            </label>
            <input
              id="cf-name"
              type="text"
              maxLength={100}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder={copy.formNamePh}
              aria-invalid={Boolean(errors.name)}
              className="min-h-[42px] w-full rounded-[4px] border border-[#c9dfe1] bg-[#f7fbfb] px-3.5 py-2 text-[14.5px] text-[#0c2226] placeholder-[#7f969a] focus:border-[#0e747a] focus:bg-white focus:outline-none dark:border-[#244e56] dark:bg-[#0b2125] dark:text-[#f0f9f9] dark:placeholder-[#6f8f93] dark:focus:border-[#3fb8bf]"
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="cf-email"
              className="mb-1.5 block text-[12.5px] font-semibold text-[#0c2226] dark:text-[#e3f2f3]"
            >
              {copy.formEmail}
            </label>
            <input
              id="cf-email"
              type="email"
              maxLength={160}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder={copy.formEmailPh}
              aria-invalid={Boolean(errors.email)}
              className="min-h-[42px] w-full rounded-[4px] border border-[#c9dfe1] bg-[#f7fbfb] px-3.5 py-2 text-[14.5px] text-[#0c2226] placeholder-[#7f969a] focus:border-[#0e747a] focus:bg-white focus:outline-none dark:border-[#244e56] dark:bg-[#0b2125] dark:text-[#f0f9f9] dark:placeholder-[#6f8f93] dark:focus:border-[#3fb8bf]"
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="cf-engagement"
            className="mb-1.5 block text-[12.5px] font-semibold text-[#0c2226] dark:text-[#e3f2f3]"
          >
            {copy.formType}
          </label>
          <select
            id="cf-engagement"
            value={engagement}
            onChange={(e) => setEngagement(e.target.value)}
            className="min-h-[42px] w-full rounded-[4px] border border-[#c9dfe1] bg-[#f7fbfb] px-3.5 py-2 text-[14.5px] text-[#0c2226] focus:border-[#0e747a] focus:bg-white focus:outline-none dark:border-[#244e56] dark:bg-[#0b2125] dark:text-[#f0f9f9] dark:focus:border-[#3fb8bf]"
          >
            {ENGAGEMENT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="cf-message"
            className="mb-1.5 block text-[12.5px] font-semibold text-[#0c2226] dark:text-[#e3f2f3]"
          >
            {copy.formMessage}
          </label>
          <textarea
            id="cf-message"
            rows={4}
            maxLength={2000}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) {
                setErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            placeholder={copy.formMessagePh}
            aria-invalid={Boolean(errors.message)}
            className="w-full resize-y rounded-[4px] border border-[#c9dfe1] bg-[#f7fbfb] px-3.5 py-2.5 text-[14.5px] leading-relaxed text-[#0c2226] placeholder-[#7f969a] focus:border-[#0e747a] focus:bg-white focus:outline-none dark:border-[#244e56] dark:bg-[#0b2125] dark:text-[#f0f9f9] dark:placeholder-[#6f8f93] dark:focus:border-[#3fb8bf]"
          />
          {errors.message && (
            <p role="alert" className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-[#0e747a] px-6 py-2.5 text-[12px] font-bold tracking-[0.07em] text-white uppercase transition-colors hover:bg-[#0b5b60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a] dark:bg-[#198f96] dark:hover:bg-[#23a3aa]"
          >
            <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.formSubmit}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-[#0e747a]/35 bg-white px-4 py-2.5 text-[12px] font-bold tracking-[0.05em] text-[#0e747a] uppercase transition-colors hover:border-[#0e747a] hover:bg-[#f0f7f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e747a] dark:border-[#3fb8bf]/40 dark:bg-transparent dark:text-[#56cbd2] dark:hover:bg-[#13343a]"
          >
            {copiedMsg ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.formCopied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.formCopy}</span>
              </>
            )}
          </button>
        </div>

        {submitted && (
          <p
            role="status"
            className="prose-justify pt-1 text-[13.5px] font-semibold text-[#0e747a] dark:text-[#4dd0d7]"
          >
            {copy.formSuccess}
          </p>
        )}
      </div>
    </form>
  );
}
