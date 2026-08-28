import { useEffect, useRef, useState } from 'react';
import { STATS, PARTNERS } from '../data/mock';
import { Reveal } from './Reveal';
import type { StatItem } from '../types';

export function Stats() {
  return (
    <section className="section border-t border-border">
      <div className="container-page">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
            {STATS.map((s, i) => (
              <StatCell key={s.label} stat={s} delay={i * 100} />
            ))}
          </div>
        </Reveal>

        <div className="mt-20 md:mt-28 border-t border-border pt-12 md:pt-16">
          <Reveal>
            <p className="eyebrow mb-6">合作伙伴 · 共同打造</p>
            <div className="flex flex-wrap gap-x-10 md:gap-x-14 gap-y-6 items-center">
              {PARTNERS.map((p) => (
                <span
                  key={p.id}
                  className="font-display text-lg md:text-xl tracking-tight text-ink-3 hover:text-ink transition-colors"
                >
                  {p.name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StatCell({ stat, delay }: { stat: StatItem; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVal(stat.value);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const start = performance.now();
          const duration = 1200;
          const target = stat.value;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(target * eased));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        });
      },
      { threshold: 0.4 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [stat.value]);

  return (
    <div ref={ref}>
      <p className="text-[10px] uppercase tracking-widest2 text-ink-3 mb-2">
        {stat.label}
      </p>
      <p className="font-display mono-num text-5xl md:text-6xl font-medium text-ink leading-none">
        {val}
        <span className="text-ink-3 text-2xl md:text-3xl ml-1">{stat.suffix ?? ''}</span>
      </p>
    </div>
  );
}
