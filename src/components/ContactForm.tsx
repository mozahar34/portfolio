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
      className="rounded-lg border border-white/15 bg-white/5 p-6 sm:p-8"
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
      <h3 className="font-display text-xl font-bold text-white">
        {copy.formTitle}
      </h3>
      <p className="prose-justify mt-1.5 mb-6 text-[13.5px] leading-relaxed text-slate-300">
        {copy.formSubtitle}
      </p>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="cf-name"
              className="mb-1.5 block text-[13px] font-medium text-slate-200"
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
              className="min-h-[42px] w-full rounded-md border border-white/20 bg-[#071529] px-3.5 py-2 text-[14.5px] text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none"
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs font-medium text-amber-300">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="cf-email"
              className="mb-1.5 block text-[13px] font-medium text-slate-200"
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
              className="min-h-[42px] w-full rounded-md border border-white/20 bg-[#071529] px-3.5 py-2 text-[14.5px] text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none"
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs font-medium text-amber-300">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="cf-engagement"
            className="mb-1.5 block text-[13px] font-medium text-slate-200"
          >
            {copy.formType}
          </label>
          <select
            id="cf-engagement"
            value={engagement}
            onChange={(e) => setEngagement(e.target.value)}
            className="min-h-[42px] w-full rounded-md border border-white/20 bg-[#071529] px-3.5 py-2 text-[14.5px] text-white focus:border-blue-400 focus:outline-none"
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
            className="mb-1.5 block text-[13px] font-medium text-slate-200"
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
            className="w-full resize-y rounded-md border border-white/20 bg-[#071529] px-3.5 py-2.5 text-[14.5px] leading-relaxed text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none"
          />
          {errors.message && (
            <p role="alert" className="mt-1 text-xs font-medium text-amber-300">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1f3a] transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.formSubmit}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/30 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {copiedMsg ? (
              <>
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.formCopied}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.formCopy}</span>
              </>
            )}
          </button>
        </div>

        {submitted && (
          <p
            role="status"
            className="prose-justify pt-1 text-[13.5px] font-medium text-emerald-300"
          >
            {copy.formSuccess}
          </p>
        )}
      </div>
    </form>
  );
}
