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
      className="border-t border-[#d5e6e8] bg-white py-20 transition-colors dark:border-[#1c4148] dark:bg-[#07171a] lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-12 xl:px-14">
        <div className="max-w-[52ch]">
          <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
            {copy.faqKicker}
          </p>
          <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[36px]">
            {copy.faqTitle}
          </h2>
          <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
            {copy.faqLead}
          </p>
        </div>

        <div className="divide-y divide-[#d5e6e8] overflow-hidden rounded-[8px] border border-[#d5e6e8] bg-[#f4fafa] shadow-[0_14px_34px_-22px_rgba(12,34,38,0.14)] dark:divide-[#1c4148] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none">
          {RECRUITER_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#eaf4f5]/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0e747a] dark:hover:bg-[#13343a] sm:px-7"
                >
                  <span className="font-sans text-[15.5px] font-semibold leading-snug text-[#0c2226] dark:text-[#f0f9f9]">
                    {isBn ? item.questionBn : item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#0e747a] transition-transform duration-200 dark:text-[#3fb8bf] ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="border-t border-[#e2eeef] bg-white px-6 py-5 dark:border-[#1c4148] dark:bg-[#0b2125] sm:px-7"
                  >
                    <p className="prose-justify text-[15px] leading-[1.74] text-[#465b5f] dark:text-[#bdd2d4]">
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
