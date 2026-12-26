import { useMemo, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  BUSINESS_TYPE_OPTIONS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/siteData';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './Icons';

export function Contact() {
  const [name, setName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const hiddenLinkRef = useRef<HTMLAnchorElement | null>(null);

  const prefilledMessage = useMemo(() => {
    const cleanName = name.trim();
    const cleanType = businessType.trim();
    const cleanWebsite = website.trim();

    if (!cleanName && !cleanType && !cleanWebsite) {
      return 'Hi Minsha, I want a free website audit';
    }

    const lines = ['Hi Minsha, I want a free website audit.'];
    if (cleanName) lines.push(`Name: ${cleanName}`);
    if (cleanType) lines.push(`Business type: ${cleanType}`);
    if (cleanWebsite) lines.push(`Website: ${cleanWebsite}`);
    return lines.join('\n');
  }, [name, businessType, website]);

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(prefilledMessage),
    [prefilledMessage]
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name so I know who to reply to.');
      return;
    }
    if (!businessType.trim()) {
      setError('Please choose or enter your business type.');
      return;
    }

    setError('');
    setSubmitted(true);

    // Trigger anchor navigation directly inside the user gesture (avoids blocked window.open)
    if (hiddenLinkRef.current) {
      hiddenLinkRef.current.href = whatsappUrl;
      hiddenLinkRef.current.click();
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(prefilledMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-[#0B1630] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column copy */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#FFC928]">Free Website Audit</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to get more local enquiries?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Fill in these three quick details. It opens WhatsApp with your message ready to send—no waiting on slow email threads.
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm text-slate-400">Direct WhatsApp</p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-2 text-lg font-semibold text-[#25D366] hover:text-[#36DE75] transition-colors tabular-nums"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </Reveal>

          {/* Right column form */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/15 bg-[#122347] p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-white"
                  >
                    Your name <span className="text-[#FFC928]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="e.g. David"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B1630] px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-[#FFC928] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-business"
                    className="block text-sm font-medium text-white"
                  >
                    Business type <span className="text-[#FFC928]">*</span>
                  </label>
                  <select
                    id="contact-business"
                    name="businessType"
                    required
                    value={businessType}
                    onChange={(e) => {
                      setBusinessType(e.target.value);
                      if (error) setError('');
                      if (submitted) setSubmitted(false);
                    }}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B1630] px-4 py-3 text-base text-white focus:border-[#FFC928] focus:outline-none"
                  >
                    <option value="" className="text-slate-400">
                      Select your business type
                    </option>
                    {BUSINESS_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-website"
                    className="block text-sm font-medium text-white"
                  >
                    Website URL <span className="text-slate-400">(optional)</span>
                  </label>
                  <input
                    id="contact-website"
                    name="website"
                    type="url"
                    autoComplete="url"
                    value={website}
                    onChange={(e) => {
                      setWebsite(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="https://yourbusiness.com"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B1630] px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-[#FFC928] focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-base font-bold text-[#0B1630] hover:bg-[#36DE75] transition-colors"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Send Audit Request on WhatsApp</span>
              </button>

              {/* Hidden anchor used safely to open WhatsApp on submit */}
              <a
                ref={hiddenLinkRef}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
              >
                Open WhatsApp
              </a>

              {submitted && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-[#FFC928]/40 bg-[#0B1630] p-4"
                >
                  <p className="text-sm font-semibold text-[#FFC928]">
                    Your WhatsApp message is ready
                  </p>
                  <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-300">
                    {prefilledMessage}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-bold text-[#0B1630] hover:bg-[#36DE75] transition-colors"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-white hover:border-[#FFC928] hover:text-[#FFC928] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#FFC928]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <p className="mt-4 text-center text-xs text-slate-400">
                No spam, no obligation and never any fake ranking guarantees.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
