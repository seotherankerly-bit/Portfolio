import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Bot,
  MapPin,
  PhoneCall,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteData';
import { WhatsAppIcon } from './Icons';

const QUERY = 'roofer near me';
type Stage = 0 | 1 | 2 | 3;

const STAGE_LABELS: { stage: Stage; label: string }[] = [
  { stage: 0, label: 'Search' },
  { stage: 1, label: 'Maps Pin' },
  { stage: 2, label: 'Top Spot' },
  { stage: 3, label: 'AI Answer' },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>(reducedMotion ? 3 : 0);
  const [typedText, setTypedText] = useState(reducedMotion ? QUERY : '');
  const [isPaused, setIsPaused] = useState(false);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setTypedText(QUERY);
      setStage(3);
      return;
    }
    if (isPaused) return;

    setTypedText('');
    setStage(0);

    let charIndex = 0;
    const timers: number[] = [];

    const typeTimer = window.setInterval(() => {
      charIndex += 1;
      setTypedText(QUERY.slice(0, charIndex));
      if (charIndex >= QUERY.length) {
        window.clearInterval(typeTimer);
      }
    }, 85);

    timers.push(window.setTimeout(() => setStage(1), 1550));
    timers.push(window.setTimeout(() => setStage(2), 2750));
    timers.push(window.setTimeout(() => setStage(3), 4050));
    timers.push(window.setTimeout(() => setRunKey((k) => k + 1), 8200));

    return () => {
      window.clearInterval(typeTimer);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [runKey, reducedMotion, isPaused]);

  const handleSelectStage = (nextStage: Stage) => {
    setIsPaused(true);
    setTypedText(QUERY);
    setStage(nextStage);
  };

  const handleReplay = () => {
    setIsPaused(false);
    setRunKey((k) => k + 1);
  };

  const whatsappHref = buildWhatsAppUrl();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1630] text-white"
    >
      {/* Soft moving navy-to-gold ambient gradient */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-gradient-drift absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(250,204,21,0.18) 0%, rgba(250,204,21,0.03) 55%, transparent 72%)',
          }}
        />
        <div
          className="animate-gradient-drift absolute -bottom-32 left-[-10%] h-[440px] w-[440px] rounded-full blur-3xl"
          style={{
            animationDelay: '-6s',
            background:
              'radial-gradient(circle, rgba(56,189,248,0.14) 0%, rgba(17,34,61,0.08) 55%, transparent 75%)',
          }}
        />
      </div>

      {/* Subtle floating icons (hidden on very small screens to keep hero clean) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <Search className="animate-float-slow absolute left-[6%] top-[18%] h-7 w-7 text-white/10" />
        <MapPin className="animate-float-slower absolute right-[48%] top-[12%] h-7 w-7 text-[#FFC928]/20" />
        <Sparkles className="animate-float-slow absolute bottom-[14%] left-[44%] h-6 w-6 text-[#FFC928]/20" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: primary headline, benefit copy, CTAs */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-sm font-medium text-[#FFC928]">
              Minsha Hoor · Local SEO, AEO &amp; GEO Specialist
            </p>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Get Found on Google, Maps &amp; AI Search
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              I help contractors, roofers, plumbers and other local businesses turn searches into calls.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#FFC928] px-6 py-3.5 text-base font-semibold text-[#0B1630] shadow-lg shadow-[#FFC928]/15 hover:bg-[#FFD85E] transition-all duration-200 whitespace-nowrap"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Get a Free Website Audit</span>
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-medium text-white hover:border-[#FFC928] hover:text-[#FFC928] transition-colors whitespace-nowrap"
              >
                <span>See My Work</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right column: Animated search -> map pin -> top card -> AI answer storyboard */}
          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-lg rounded-3xl border border-white/15 bg-[#122347]/90 p-5 shadow-2xl shadow-black/35 backdrop-blur-sm sm:p-6">
              {/* Top control row */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-300">
                  Illustrative search preview
                </p>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 hover:text-[#FFC928] transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay</span>
                </button>
              </div>

              {/* 1. Search bar typing "roofer near me" */}
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white px-4 py-3 text-[#0B1630] shadow-sm">
                <Search className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                <div className="min-h-[24px] flex-1 text-base font-medium">
                  <span>{typedText}</span>
                  {stage === 0 && !reducedMotion && (
                    <span
                      aria-hidden="true"
                      className="animate-cursor ml-0.5 inline-block h-5 w-0.5 align-middle bg-[#0B1630]"
                    />
                  )}
                </div>
                <span className="text-xs font-semibold text-[#0B1630]/60 shrink-0">
                  Search
                </span>
              </div>

              {/* 2. Vector map strip with animated dropping pin */}
              <div className="relative mt-4 h-36 overflow-hidden rounded-2xl border border-white/10 bg-[#0D1C33]">
                <svg
                  viewBox="0 0 420 150"
                  aria-hidden="true"
                  className="h-full w-full opacity-75"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <rect width="420" height="150" fill="#0D1C33" />
                  <path
                    d="M0 40 L420 40 M0 95 L420 95 M70 0 L70 150 M180 0 L180 150 M295 0 L295 150 M370 0 L370 150"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="6"
                  />
                  <path
                    d="M0 120 Q110 85 215 100 T420 62"
                    fill="none"
                    stroke="rgba(250,204,21,0.18)"
                    strokeWidth="4"
                  />
                  <rect x="92" y="52" width="66" height="30" rx="4" fill="rgba(255,255,255,0.05)" />
                  <rect x="202" y="52" width="72" height="30" rx="4" fill="rgba(255,255,255,0.05)" />
                  <rect x="310" y="104" width="48" height="34" rx="4" fill="rgba(255,255,255,0.05)" />
                  <rect x="12" y="54" width="44" height="28" rx="4" fill="rgba(255,255,255,0.05)" />
                  <circle cx="115" cy="112" r="5" fill="rgba(255,255,255,0.28)" />
                  <circle cx="330" cy="36" r="5" fill="rgba(255,255,255,0.28)" />
                </svg>

                {/* Animated pin drop */}
                <div
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                    stage >= 1 ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="relative flex flex-col items-center">
                    {stage >= 1 && (
                      <span
                        aria-hidden="true"
                        className="animate-pin-ring absolute -bottom-1 h-6 w-6 rounded-full border-2 border-[#FFC928]"
                      />
                    )}
                    <div
                      key={`pin-${runKey}-${stage >= 1}`}
                      className={stage >= 1 ? 'animate-pin-drop' : ''}
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFC928] text-[#0B1630] shadow-lg shadow-[#FFC928]/30">
                        <MapPin className="h-6 w-6" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Business cards reordering (illustrative, no fake ratings or stats) */}
              <div className="relative mt-4 h-[136px]">
                {/* Other business row */}
                <div
                  className={`absolute inset-x-0 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-transform duration-500 ease-out ${
                    stage >= 2 ? 'translate-y-[74px] opacity-65' : 'translate-y-0 opacity-90'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-300">
                      Other Local Company
                    </p>
                    <p className="text-xs text-slate-400">
                      Standard listing · Lower visibility
                    </p>
                  </div>
                  <span className="text-xs font-medium text-slate-400 shrink-0 tabular-nums">
                    #2
                  </span>
                </div>

                {/* Highlighted local business moving to top */}
                <div
                  className={`absolute inset-x-0 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-500 ease-out ${
                    stage >= 2
                      ? 'translate-y-0 border-[#FFC928]/70 bg-white text-[#0B1630] shadow-lg'
                      : 'translate-y-[74px] border-white/10 bg-white/10 text-white'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      Your Local Business
                    </p>
                    <p
                      className={`truncate text-xs ${
                        stage >= 2 ? 'text-slate-600' : 'text-slate-300'
                      }`}
                    >
                      Optimized profile · Example preview
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                        stage >= 2
                          ? 'bg-[#FFC928] text-[#0B1630]'
                          : 'bg-white/10 text-slate-300'
                      }`}
                      aria-hidden="true"
                    >
                      <PhoneCall className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold tabular-nums">
                      {stage >= 2 ? '#1' : '#3'}
                    </span>
                  </div>
                </div>
              </div>

              {/* 4. AI answer bubble */}
              <div
                className={`mt-3 rounded-2xl border border-[#FFC928]/40 bg-[#0B1630] p-4 transition-all duration-500 ease-out ${
                  stage >= 3
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-3 opacity-0 pointer-events-none'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFC928]/15 text-[#FFC928]">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#FFC928]">
                      AI Search Answer · Example
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      Clear service pages and local info help AI tools mention{' '}
                      <span className="font-semibold text-white">Your Local Business</span>{' '}
                      when homeowners ask who to call nearby.
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive stage switcher */}
              <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-xl bg-[#0B1630]/80 p-1">
                {STAGE_LABELS.map((item) => {
                  const active = stage === item.stage;
                  return (
                    <button
                      key={item.stage}
                      type="button"
                      onClick={() => handleSelectStage(item.stage)}
                      className={`rounded-lg px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#FFC928] text-[#0B1630]'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
