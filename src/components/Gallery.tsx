import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/mock';
import { Reveal } from './Reveal';
import { Lightbox } from './Lightbox';
import type { GalleryImage } from '../types';

export function Gallery() {
  const [active, setActive] = useState<GalleryImage | undefined>(undefined);

  return (
    <section id="space-section" className="section bg-surface-2/60 border-y border-border/60">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-4">看见 GeekWinWin 1903</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="display-tight font-display font-medium text-ink text-[clamp(2rem,4.5vw,3rem)] leading-[1.08]">
                真实的现场，
                <br className="md:hidden" />
                而不是渲染图。
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="text-ink-2 text-base max-w-md md:text-right">
              8 张图覆盖开放工位、路演区、Workshop 长桌、咖啡角、露台 ·  点击看大图。
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY_IMAGES.map((img, idx) => {
            // Span rules: 0 (wide) -> col-span-2
            //            1,4,7 (square/tall) -> col-span-1 row-span-1
            //            2 (tall) -> row-span-2
            const span = img.ratio === 'wide' ? 'col-span-2 row-span-1' :
                         img.ratio === 'tall' && idx % 4 === 2 ? 'col-span-1 row-span-2' :
                         'col-span-1 row-span-1';

            const aspectClass =
              img.ratio === 'wide' ? 'aspect-[16/9]' :
              img.ratio === 'tall' ? 'aspect-[3/4]' :
              'aspect-square';

            return (
              <Reveal
                key={img.id}
                delay={60 * idx}
                className={`${span} ${aspectClass}`}
              >
                <button
                  type="button"
                  className="relative w-full h-full group overflow-hidden rounded-md bg-surface"
                  onClick={() => setActive(img)}
                  aria-label={`放大查看 ${img.alt}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-bg text-xs font-medium opacity-0 group-hover:opacity-100 transition">
                    <span>{img.caption}</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Lightbox open={!!active} image={active} onClose={() => setActive(undefined)} />
    </section>
  );
}
