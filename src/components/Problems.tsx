import { Bot, MapPinOff, MousePointerClick } from 'lucide-react';
import { PROBLEMS, buildWhatsAppUrl } from '../data/siteData';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './Icons';

const PROBLEM_ICONS = {
  maps: MapPinOff,
  calls: MousePointerClick,
  ai: Bot,
} as const;

export function Problems() {
  return (
    <section id="problems" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0B1630]/60">
            Common local challenges
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1630] sm:text-4xl">
            Is this your business?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
            If local customers cannot spot you quickly on Google, Maps or AI answers, those calls usually go to someone else.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROBLEMS.map((problem, index) => {
            const Icon = PROBLEM_ICONS[problem.id];
            return (
              <Reveal key={problem.id} delayMs={index * 70}>
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F5F7FA] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#0B1630]/25 hover:bg-white">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1630] text-[#FFC928]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold leading-snug text-[#0B1630]">
                    {problem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                    {problem.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex justify-start sm:justify-center">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3 text-base font-bold text-[#0B1630] hover:bg-[#36DE75] transition-colors"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Check My Website for Free</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
