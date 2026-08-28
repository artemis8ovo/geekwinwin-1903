import { useEffect, useState } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Button } from './Button';
import { Reveal } from './Reveal';
import { navigateAnchor } from '../lib/router';
import { STATS, OCCUPIED_DATES } from '../data/mock';
import { toIsoDate } from '../lib/format';

export function Hero() {
  // "今日空格"动态值：根据占用日期算出今天 4/8 中的 N
  const [liveNum, setLiveNum] = useState(4);
  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const iso = toIsoDate(today);
    const occupied = OCCUPIED_DATES.includes(iso);
    setLiveNum(occupied ? 2 : 4 + (today.getDate() % 3));
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[88svh] md:min-h-[92svh] flex items-center pt-28 md:pt-32 pb-16 overflow-hidden"
    >
      {/* Space number as the large background brand mark. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 md:right-2 bottom-[-10rem] md:bottom-[-6rem]
                   font-display mono-num text-[18rem] md:text-[26rem] lg:text-[34rem]
                   leading-none text-surface-2 select-none tracking-tightest"
      >
        1903
      </span>

      <div className="container-page relative">
        <Reveal>
          <p className="eyebrow mb-6">
            GEEKWINWIN 1903 · 极客跳动
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="display-tight font-display font-medium text-ink leading-[1.05] text-[clamp(2.5rem,8vw,5.5rem)]">
            做最靠谱的
            <br />
            <span className="text-brand-500">软件技术服务</span>
            {' '}公司。
          </h1>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-6 md:mt-8 text-base md:text-lg text-ink-2 max-w-2xl leading-relaxed">
            GeekWinWin 1903 由极客跳动运营 — 面向技术交流、行业分享、企业活动与团队协作，提供靠谱、开放、有温度的空间服务。
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3">
            <Button
              variant="brand"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => navigateAnchor('booking-section')}
            >
              立即预约
            </Button>
            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowDown className="w-4 h-4" />}
              onClick={() => navigateAnchor('space-section')}
            >
              看空间
            </Button>
          </div>
        </Reveal>

        <Reveal delay={460}>
          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 max-w-3xl">
            {STATS.map((s) => (
              <div key={s.label} className="border-t border-border pt-3">
                <p className="text-[10px] uppercase tracking-widest2 text-ink-3 mb-1">
                  {s.label}
                </p>
                <p className="font-display mono-num text-2xl md:text-3xl font-medium text-ink">
                  {s.value}
                  <span className="text-ink-3 text-base ml-1">{s.suffix ?? ''}</span>
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Live status card */}
        <Reveal delay={580}>
          <div className="hidden md:block absolute right-0 top-32 lg:top-28 w-64 card-surface shadow-sm p-5">
            <p className="text-[10px] uppercase tracking-widest2 text-ink-3 mb-2">
              TODAY · 今日空格
            </p>
            <p className="font-display mono-num text-3xl font-medium text-ink">
              {liveNum}
              <span className="text-ink-3 text-base"> / 8</span>
            </p>
            <p className="mt-3 text-xs text-ink-2">
              下一场 · 09.02 · 14:00 · 沙龙
            </p>
            <div className="mt-3 h-1.5 rounded-full bg-surface-2 overflow-hidden">
              <div
                className="h-full bg-brand-500 rounded-full transition-all"
                style={{ width: `${(liveNum / 8) * 100}%` }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
