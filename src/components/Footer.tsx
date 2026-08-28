import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { SITE } from '../data/mock';
import { Reveal } from './Reveal';

export function Footer() {
  return (
    <footer id="footer-section" className="border-t border-border bg-bg py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <p className="text-sm md:text-base font-medium text-ink mb-2">
            {SITE.slogan}
          </p>
          <p className="text-xs text-ink-3 mb-12 md:mb-16">
            接待时间 · 周一至周五 09:30 — 21:00 · 周末活动需提前 72h 沟通
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          <FooterCol title="地址">
            <Item icon={<MapPin className="w-4 h-4" />}>{SITE.address}</Item>
          </FooterCol>
          <FooterCol title="联系">
            <Item icon={<Mail className="w-4 h-4" />}>
              <a href={`mailto:${SITE.contactEmail}`} className="hover:text-brand-500 transition">
                {SITE.contactEmail}
              </a>
            </Item>
            <Item icon={<MessageCircle className="w-4 h-4" />}>
              微信 · {SITE.contactWechat}
            </Item>
          </FooterCol>
          <FooterCol title="品牌">
            <Item>
              <span className="font-display text-lg text-ink">GeekWinWin 1903</span>
              <span className="text-[10px] text-ink-3 ml-1 align-top">®</span>
            </Item>
            <Item>
              <span className="text-xs text-ink-3 tracking-widest3">极客跳动</span>
            </Item>
          </FooterCol>
        </div>

        <div className="mt-16 pt-6 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-xs text-ink-3">
            © 2026 极客跳动 · GeekWinWin 1903 · All rights reserved.
          </p>
          <p className="text-xs text-ink-3">
            Built with Vite · React · Tailwind · Deployed on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-5">{title}</p>
      <div className="space-y-3 text-sm text-ink-2">{children}</div>
    </div>
  );
}

function Item({ icon, children }: { icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      {icon && <span className="mt-0.5 text-ink-3">{icon}</span>}
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}
