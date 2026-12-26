import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/siteData';
import { Reveal } from './Reveal';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <Reveal className="text-left sm:text-center">
          <p className="text-sm font-semibold text-[#0B1630]/60">FAQ</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1630] sm:text-4xl">
            Honest answers to common questions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334155]">
            Plain-English details about timelines, AI search, budgets and what you get in the free audit.
          </p>
        </Reveal>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            const triggerId = `${faq.id}-trigger`;

            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F5F7FA] transition-colors"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(faq.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-[#0B1630] hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0B1630]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#334155] sm:text-base"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
