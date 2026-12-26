import {
  SERVICES,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/siteData';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './Icons';

const SOCIAL_ICON_MAP = {
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#071024] pb-24 pt-14 text-slate-300 sm:pb-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & WhatsApp */}
          <div className="md:col-span-4">
            <a
              href="#top"
              className="text-xl font-bold tracking-tight text-white hover:text-[#FFC928] transition-colors"
            >
              Minsha Hoor
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Local SEO, AEO &amp; GEO Specialist helping small and local businesses get found on Google, Maps and AI search.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#25D366] hover:text-[#36DE75] transition-colors tabular-nums"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
          </div>

          {/* Services list */}
          <div className="md:col-span-5">
            <h2 className="text-sm font-semibold text-white">Services</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 hover:text-[#FFC928] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Follow</h2>
            <div className="mt-4 flex flex-col gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="inline-flex items-center gap-2.5 text-sm text-slate-400 hover:text-[#FFC928] transition-colors"
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Minsha Hoor. All rights reserved.</p>
          <p>Clear work, honest reporting, no guaranteed ranking claims.</p>
        </div>
      </div>
    </footer>
  );
}
