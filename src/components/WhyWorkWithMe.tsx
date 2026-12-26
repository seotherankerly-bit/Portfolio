import { BookOpen, FileBarChart2, MessageCircle, ShieldCheck } from 'lucide-react';
import { WHY_WORK_WITH_ME } from '../data/siteData';
import { Reveal } from './Reveal';

const WHY_ICONS = {
  direct: MessageCircle,
  reports: FileBarChart2,
  english: BookOpen,
  'no-guarantees': ShieldCheck,
} as const;

export function WhyWorkWithMe() {
  return (
    <section id="why-me" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0B1630]/70">How I work</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1630] sm:text-4xl">
            Why Work With Me
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
            Straightforward local SEO built for business owners who want honest work without confusing buzzwords.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_WORK_WITH_ME.map((item, index) => {
            const Icon = WHY_ICONS[item.id];
            return (
              <Reveal key={item.id} delayMs={index * 55} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1630] text-[#FFC928]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0B1630]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
