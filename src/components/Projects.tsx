import { useEffect, useState } from 'react';
import { Image as ImageIcon, Maximize2, X } from 'lucide-react';
import {
  MORE_RESULTS_SNAPSHOTS,
  SEARCH_RESULTS,
  type ResultScreenshot,
} from '../data/projects';
import { buildWhatsAppUrl } from '../data/siteData';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './Icons';

interface ScreenshotButtonProps {
  screenshot: ResultScreenshot;
  onZoom: (shot: ResultScreenshot) => void;
}

function ScreenshotButton({ screenshot, onZoom }: ScreenshotButtonProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onZoom(screenshot)}
      className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-[#F5F7FA] text-left focus-visible:outline-[#FFC928]"
      aria-label={`Zoom screenshot: ${screenshot.label}`}
    >
      {failed ? (
        <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 bg-[#F5F7FA] px-4 text-center text-[#334155]">
          <ImageIcon className="h-6 w-6" aria-hidden="true" />
          <span className="text-xs font-medium">{screenshot.label}</span>
        </div>
      ) : (
        <img
          src={screenshot.src}
          alt={screenshot.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      )}
      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#0B1630]/88 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-[#FFC928] group-hover:text-[#0B1630]">
        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Tap to zoom</span>
      </span>
    </button>
  );
}

export function Projects() {
  const [lightboxShot, setLightboxShot] = useState<ResultScreenshot | null>(null);

  useEffect(() => {
    if (!lightboxShot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxShot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxShot]);

  return (
    <section id="projects" className="bg-[#F5F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0B1630]/70">
            Search Console Proof
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1630] sm:text-4xl">
            Search Performance Results
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334155] sm:text-lg">
            Real Google Search Console snapshots. Client names are kept private.
          </p>
        </Reveal>

        {/* 3 Featured Result Cards */}
        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {SEARCH_RESULTS.map((result, index) => (
            <Reveal key={result.id} delayMs={index * 60} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/80">
                <p className="text-xs font-medium text-[#334155]">
                  {result.period}
                </p>

                <h3 className="mt-1.5 text-xl font-bold leading-snug text-[#0B1630]">
                  {result.title}
                </h3>

                {/* Large stat numbers grid */}
                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-slate-100 py-5">
                  {result.stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-xs font-medium text-[#334155]">
                        {stat.label}
                      </dt>
                      <dd className="mt-0.5 text-2xl font-bold tracking-tight text-[#0B1630] tabular-nums sm:text-[1.7rem]">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 text-sm font-medium leading-relaxed text-[#334155] sm:text-[0.95rem]">
                  {result.summary}
                </p>

                <div className="mt-5">
                  <ScreenshotButton
                    screenshot={result.screenshot}
                    onZoom={setLightboxShot}
                  />
                </div>

                <div className="mt-auto pt-6">
                  <a
                    href={buildWhatsAppUrl(result.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-5 py-3 text-sm font-bold text-[#0B1630] hover:bg-[#FFD85E] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Get a Free Audit</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* More Results Gallery */}
        <Reveal className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-[#0B1630]">
                More Results
              </h3>
              <p className="mt-1.5 text-sm text-[#334155] sm:text-base">
                Additional Google Search Console snapshots. Tap any screenshot to zoom in.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_RESULTS_SNAPSHOTS.map((shot) => (
              <figure
                key={shot.src}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3.5"
              >
                <ScreenshotButton screenshot={shot} onZoom={setLightboxShot} />
                <figcaption className="mt-3 px-0.5">
                  <p className="text-sm font-semibold text-[#0B1630]">
                    {shot.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#334155] tabular-nums">
                    {shot.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        {/* Clear WhatsApp CTA after Results */}
        <Reveal className="mt-14 rounded-3xl bg-[#0B1630] px-6 py-10 text-center text-white sm:px-10">
          <h3 className="mx-auto max-w-xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Want to see where your website stands?
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
            Send your website link on WhatsApp and I&apos;ll reply with a clear, honest free audit.
          </p>
          <a
            href={buildWhatsAppUrl('Hi Minsha, I saw your search results and want a free website audit.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-7 py-3.5 text-base font-bold text-[#0B1630] hover:bg-[#36DE75] transition-colors"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Message on WhatsApp for a Free Audit</span>
          </a>
        </Reveal>
      </div>

      {/* Tap-to-zoom Lightbox Modal */}
      {lightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.label}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071024]/92 p-4 backdrop-blur-sm"
          onClick={() => setLightboxShot(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-white p-4 shadow-2xl sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0B1630]">
                  {lightboxShot.label}
                </h3>
                <p className="text-xs text-[#334155] tabular-nums">
                  {lightboxShot.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxShot(null)}
                aria-label="Close screenshot preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F7FA] text-[#0B1630] hover:bg-[#0B1630] hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F5F7FA]">
              <img
                src={lightboxShot.src}
                alt={lightboxShot.alt}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
