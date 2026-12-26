import {
  Droplets,
  Hammer,
  Home,
  Sparkles,
  Trees,
  Wind,
  Zap,
} from 'lucide-react';
import { INDUSTRIES } from '../data/siteData';
import { Reveal } from './Reveal';

const INDUSTRY_ICONS = {
  hammer: Hammer,
  home: Home,
  droplets: Droplets,
  zap: Zap,
  wind: Wind,
  sparkles: Sparkles,
  trees: Trees,
} as const;

export function Industries() {
  return (
    <section id="industries" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0B1630]/70">Who I work with</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1630] sm:text-4xl">
            Industries I Help
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
            Focused SEO, AEO and GEO built around local service businesses that rely on steady calls and enquiries.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, index) => {
            const Icon = INDUSTRY_ICONS[industry.icon];
            return (
              <Reveal key={industry.id} delayMs={index * 45} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#0B1630]/25 hover:bg-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1630] text-[#FFC928]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0B1630]">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {industry.detail}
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
