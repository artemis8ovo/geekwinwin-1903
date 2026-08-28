import { Sparkles, Wrench, Briefcase, Users } from 'lucide-react';
import { SPACE_FEATURES } from '../data/mock';
import { Reveal } from './Reveal';
import type { SpaceFeature } from '../types';

const ICONS = { Sparkles, Wrench, Briefcase, Users } as const;

export function Features() {
  return (
    <section id="features" className="section">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow mb-4">适合做什么</p>
          <h2 className="display-tight font-display font-medium text-ink text-[clamp(2rem,4.5vw,3rem)] max-w-3xl leading-[1.08]">
            这里适合办 4 类活动，
            <br className="hidden md:block" />
            也欢迎第 5 种。
          </h2>
          <p className="mt-4 text-ink-2 max-w-2xl text-base">
            不只是工位与投影。GeekWinWin 1903 是为“对话”和“动手”设计的：沙发围合、白板墙、可移动家具、咖啡角随时补给。
          </p>
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {SPACE_FEATURES.map((f, idx) => (
            <Reveal key={f.title} delay={80 * idx}>
              <FeatureCard feature={f} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: SpaceFeature }) {
  const Icon = ICONS[feature.icon];
  return (
    <article className="card-surface p-6 md:p-7 h-full hover:shadow-md hover:border-border-strong transition-all duration-300">
      <div className="w-10 h-10 rounded-md bg-brand-50 flex items-center justify-center text-brand-500">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="mt-5 font-display text-xl font-medium text-ink">{feature.title}</h3>
      <p className="mt-1 text-xs uppercase tracking-wider2 text-ink-3">{feature.subtitle}</p>
      <p className="mt-3 text-sm text-ink-2 leading-relaxed">{feature.description}</p>
    </article>
  );
}
