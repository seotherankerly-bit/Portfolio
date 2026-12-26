import { buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './Icons';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Minsha Hoor on WhatsApp for a free website audit"
      className="fixed bottom-4 right-4 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-bold text-[#0B1630] shadow-xl shadow-black/25 ring-2 ring-[#0B1630]/15 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#36DE75] sm:bottom-6 sm:right-6 sm:h-13 sm:px-5"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="whitespace-nowrap">Free Audit</span>
    </a>
  );
}
