import {
  ClipboardCheck,
  FileText,
  Link2,
  MapPin,
  MessageSquareText,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SERVICES, buildWhatsAppUrl, type ServiceItem } from '../data/siteData';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './Icons';

const SERVICE_ICONS: Record<ServiceItem['icon'], typeof MapPin> = {
  mapPin: MapPin,
  fileText: FileText,
  link2: Link2,
  wrench: Wrench,
  search: Search,
  clipboardCheck: ClipboardCheck,
  messageSquareText: MessageSquareText,
  sparkles: Sparkles,
};

export function Services() {
  return (
    <section id="services" className="bg-[#0B1630] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#FFC928]">Services</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Clear SEO, AEO &amp; GEO services for local businesses
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Practical work built around one goal: helping people in your service area find you and reach out.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            const message = `Hi Minsha, I want to ask about ${service.title} for my business.`;
            return (
              <Reveal key={service.id} delayMs={index * 45} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#122347] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#FFC928]/60">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFC928]/15 text-[#FFC928]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold leading-snug text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                    {service.benefit}
                  </p>

                  <a
                    href={buildWhatsAppUrl(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-[#0B1630] hover:bg-[#36DE75] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Ask About This</span>
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* WhatsApp CTA after Services */}
        <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-[#122347] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-white">
              Not sure which service your business needs first?
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Message me on WhatsApp and I&apos;ll point out the top priorities for free.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Hi Minsha, I am not sure which SEO service I need. Can we do a free website audit?')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-[#0B1630] hover:bg-[#36DE75] transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
