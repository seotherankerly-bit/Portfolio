import {
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Search,
  Stethoscope,
} from 'lucide-react';
import { AUDIT_INCLUDES, buildWhatsAppUrl } from '../data/siteData';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './Icons';

const AUDIT_ICONS = {
  health: Stethoscope,
  keywords: Search,
  gbp: MapPin,
  fixes: ClipboardCheck,
} as const;

export function FreeAudit() {
  return (
    <section id="audit" className="bg-[#F5F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0B1630]/70">Zero obligation</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1630] sm:text-4xl">
              What You Get in Your Free Audit
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
              Before spending anything, see what is holding your website and Google Business Profile back from local calls.
            </p>
            <a
              href={buildWhatsAppUrl('Hi Minsha, I want my free website audit.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-base font-bold text-[#0B1630] hover:bg-[#36DE75] transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Claim Your Free Audit on WhatsApp</span>
            </a>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {AUDIT_INCLUDES.map((item, index) => {
              const Icon = AUDIT_ICONS[item.id];
              return (
                <Reveal key={item.id} delayMs={index * 55} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFC928] text-[#0B1630]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <CheckCircle2
                        className="h-5 w-5 text-[#25D366] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0B1630]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
