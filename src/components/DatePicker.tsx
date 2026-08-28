import { useMemo, useRef } from 'react';
import clsx from 'clsx';
import { nextNDays, pad, toIsoDate } from '../lib/format';

interface DatePickerProps {
  value: string;          // ISO YYYY-MM-DD
  onChange: (iso: string) => void;
  occupied: string[];
  rangeDays?: number;     // default 14
  className?: string;
}

export function DatePicker({
  value,
  onChange,
  occupied,
  rangeDays = 14,
  className,
}: DatePickerProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  // Render 14 days starting from today (next 14 days)
  const days = useMemo(() => nextNDays(rangeDays, today), [today, rangeDays]);
  const lastDay = days[days.length - 1] ?? today;

  const weekdayShort = ['日', '一', '二', '三', '四', '五', '六'];
  const todayIso = toIsoDate(today);

  return (
    <div className={clsx('w-full', className)}>
      {/* Header: the fixed range may cross into the following month. */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-semibold text-ink">
          {today.getFullYear()} 年 {pad(today.getMonth() + 1)} 月
          {(lastDay.getMonth() !== today.getMonth() || lastDay.getFullYear() !== today.getFullYear()) && (
            <> — {lastDay.getFullYear()} 年 {pad(lastDay.getMonth() + 1)} 月</>
          )}
          <span className="text-ink-3 ml-2 font-normal">— 选择预约日期（未来 {rangeDays} 天）</span>
        </div>
      </div>

      {/* Date cells */}
      <div ref={gridRef} role="grid" aria-label="未来可预约日期" className="grid grid-cols-7 gap-2">
        {days.map((d, index) => {
          const iso = toIsoDate(d);
          const isPast = iso < todayIso;
          const isOccupied = occupied.includes(iso);
          const disabled = isPast || isOccupied;
          const selected = value === iso;
          const isToday = iso === todayIso;
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onClick={() => onChange(iso)}
              onKeyDown={(event) => {
                if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
                event.preventDefault();
                const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : event.key === 'ArrowUp' ? -7 : 7;
                let nextIndex = index + direction;
                while (nextIndex >= 0 && nextIndex < days.length) {
                  const nextIso = toIsoDate(days[nextIndex]);
                  if (!occupied.includes(nextIso)) {
                    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${nextIso}"]`)?.focus();
                    break;
                  }
                  nextIndex += direction > 0 ? 1 : -1;
                }
              }}
              data-date={iso}
              role="gridcell"
              aria-pressed={selected}
              className={clsx(
                'relative h-14 md:h-16 rounded-sm flex flex-col items-center justify-center',
                'text-sm font-medium transition-all duration-200',
                'disabled:opacity-30 disabled:cursor-not-allowed',
                !disabled && !selected && 'bg-surface-2 hover:bg-border',
                selected && 'bg-brand-500 text-white shadow-brand scale-[1.04]',
                isToday && !selected && 'ring-1 ring-brand-500/40',
              )}
              title={
                disabled
                  ? isOccupied
                    ? '已被占用'
                    : '过去日期'
                  : isToday
                  ? '今天'
                  : iso
              }
            >
              <span
                className="text-[10px] uppercase tracking-wider text-ink-3 leading-none mb-1"
                style={selected ? { color: 'rgba(255,255,255,.7)' } : undefined}
              >
                {weekdayShort[d.getDay()]}
              </span>
              <span className="text-base mono-num leading-none">{d.getDate()}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
