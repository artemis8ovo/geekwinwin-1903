import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import { navigateAnchor } from '../lib/router';
import { Button } from './Button';

const LINKS = [
  { label: '空间', anchor: 'space-section' },
  { label: '活动', anchor: 'booking-section' },
  { label: '关于', anchor: 'footer-section' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={clsx(
        'fixed top-0 inset-x-0 z-40 transition-all duration-300',
        scrolled
          ? 'bg-bg/85 backdrop-blur-md border-b border-border/60'
          : 'bg-transparent',
      )}
    >
      <div className="container-page flex items-center h-16 md:h-20">
        {/* Brand */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            window.location.hash = '#/';
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex flex-col leading-none group"
        >
          <span className="font-display text-2xl font-bold text-ink tracking-tighter">
            1903
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-widest3 text-ink-3 group-hover:text-ink-2 transition">
            极客跳动
          </span>
          <span className="block w-7 h-[2px] bg-brand-500 mt-1 group-hover:w-10 transition-all" />
        </a>

        {/* Center links (desktop) */}
        <nav className="hidden md:flex items-center gap-10 ml-12 lg:ml-16 text-sm text-ink-2">
          {LINKS.map((l) => (
            <button
              key={l.anchor}
              type="button"
              className="hover:text-ink transition-colors"
              onClick={() => navigateAnchor(l.anchor)}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Button
            variant="brand"
            size="sm"
            className="hidden md:inline-flex"
            onClick={() => navigateAnchor('booking-section')}
          >
            预约空间
          </Button>
          <button
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-ink/5 transition"
            aria-label="打开菜单"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-bg/95 backdrop-blur-md">
          <div className="container-page py-6 flex flex-col gap-4">
            {LINKS.map((l) => (
              <button
                key={l.anchor}
                type="button"
                className="text-left text-base font-medium text-ink py-2 hover:text-brand-500 transition"
                onClick={() => {
                  setMobileOpen(false);
                  navigateAnchor(l.anchor);
                }}
              >
                {l.label}
              </button>
            ))}
            <Button
              variant="brand"
              size="md"
              fullWidth
              onClick={() => {
                setMobileOpen(false);
                navigateAnchor('booking-section');
              }}
            >
              预约空间
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
