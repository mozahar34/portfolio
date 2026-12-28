import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { RECRUITER_FAQS, UI_COPY, type Locale } from '../data/portfolioData';

interface FaqSectionProps {
  lang: Locale;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const [openId, setOpenId] = useState<string | null>(RECRUITER_FAQS[0].id);

  return (
    <section
      id="faq"
      className="border-t border-slate-200 bg-[#f6f8fb] py-20 transition-colors dark:border-slate-800 dark:bg-[#0c1a2e] lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-12 xl:px-14">
        <div className="max-w-[52ch]">
          <p className="mb-2.5 text-[12px] font-semibold tracking-[0.11em] text-[#1d4ed8] dark:text-blue-400">
            {copy.faqKicker}
          </p>
          <h2 className="mb-3 font-display text-[24px] font-semibold leading-[1.24] tracking-[-0.015em] text-[#0b1f3a] text-balance dark:text-slate-100 sm:text-[30px]">
            {copy.faqTitle}
          </h2>
          <p className="prose-justify text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300 sm:text-[15.5px]">
            {copy.faqLead}
          </p>
        </div>

        <div className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-[#fafbfd] dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0c1a2e]">
          {RECRUITER_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-100/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1d4ed8] dark:hover:bg-[#0f223d] sm:px-7"
                >
                  <span className="font-sans text-[15.5px] font-semibold leading-snug text-[#0b1f3a] dark:text-slate-100">
                    {isBn ? item.questionBn : item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#1d4ed8] transition-transform duration-200 dark:text-blue-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="border-t border-slate-200/80 bg-white px-6 py-5 dark:border-slate-800 dark:bg-[#07111f] sm:px-7"
                  >
                    <p className="prose-justify text-[15px] leading-[1.72] text-slate-600 dark:text-slate-300">
                      {isBn ? item.answerBn : item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
