import { useState } from 'react';
import { User } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/siteData';
import { Reveal } from './Reveal';
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './Icons';

const PORTRAIT_SRC = '/assets/aistudio/image.png_cd1247f7_f5ed471c.jpg';

const SOCIAL_ICON_MAP = {
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
} as const;

export function About() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="bg-[#F5F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Portrait */}
          <Reveal className="md:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg shadow-slate-200/60">
              {imgFailed ? (
                <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-3 bg-[#0B1630] px-6 text-center text-white">
                  <User className="h-12 w-12 text-[#FFC928]" aria-hidden="true" />
                  <p className="text-base font-semibold">Minsha Hoor</p>
                  <p className="text-sm text-slate-300">
                    Local SEO, AEO &amp; GEO Specialist
                  </p>
                </div>
              ) : (
                <img
                  src={PORTRAIT_SRC}
                  alt="Minsha Hoor, Local SEO, AEO and GEO Specialist"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgFailed(true)}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              )}
            </div>
          </Reveal>

          {/* Bio & Social Links */}
          <Reveal delayMs={80} className="md:col-span-7">
            <p className="text-sm font-semibold text-[#0B1630]/60">About me</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1630] sm:text-4xl">
              Meet Minsha Hoor
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Hi, I&apos;m Minsha Hoor, a Local SEO, AEO &amp; GEO Specialist. I help small and local businesses get found on Google, Maps and AI search. I focus on clear work, honest reporting and websites that bring real enquiries.
            </p>

            <div className="mt-8">
              <p className="text-sm font-semibold text-[#0B1630]">Connect with me</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.name];
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1630] hover:border-[#0B1630] hover:bg-[#0B1630] hover:text-[#FFC928] transition-colors"
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
