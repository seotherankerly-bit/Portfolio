import { useEffect, useRef, useState } from 'react';
import { BarChart3, Compass, SearchCheck, Wrench } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';
import { Reveal } from './Reveal';

const STEP_ICONS = [SearchCheck, Compass, Wrench, BarChart3] as const;

export function Process() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setActiveIndex(PROCESS_STEPS.length - 1);
      return;
    }

    let timers: number[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            timers = PROCESS_STEPS.map((_, idx) =>
              window.setTimeout(() => setActiveIndex(idx), idx * 320)
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#0B1630] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#FFC928]">How it works</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A simple four-step process
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            No confusing jargon or long contracts—just clear steps so you always know what is being worked on.
          </p>
        </Reveal>

        <div className="relative mt-14">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-8 hidden h-px bg-white/15 lg:block"
          >
            <div
              className="h-full origin-left bg-[#FFC928] transition-transform duration-700 ease-out"
              style={{
                transform: `scaleX(${activeIndex / (PROCESS_STEPS.length - 1)})`,
              }}
            />
          </div>

          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              const isHighlighted = idx <= activeIndex;
              return (
                <li
                  key={item.step}
                  className={`relative rounded-2xl border p-6 transition-all duration-500 ${
                    isHighlighted
                      ? 'border-[#FFC928]/55 bg-[#122347] opacity-100 translate-y-0'
                      : 'border-white/10 bg-[#122347]/60 opacity-85 translate-y-1'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-500 ${
                        isHighlighted
                          ? 'bg-[#FFC928] text-[#0B1630]'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold text-slate-400 tabular-nums">
                      Step {item.step}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
