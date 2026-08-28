// Lightweight format helpers

export function formatDateZh(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  const wd = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日 · 周${wd}`;
}

export function formatDateShort(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export function pad(n: number, len = 2): string {
  return String(n).padStart(len, '0');
}

export function nextNDays(n: number, from: Date = new Date()): Date[] {
  const out: Date[] = [];
  const start = new Date(from);
  start.setHours(0, 0, 0, 0);
  for (let i = 0; i < n; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    out.push(d);
  }
  return out;
}

export function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function describePeople(n: number): string {
  if (n <= 10)  return '小聚型 · 推荐 30 m² 空间';
  if (n <= 30)  return '标准场 · 推荐围合沙发区';
  if (n <= 80)  return '正式场 · 推荐路演区';
  if (n <= 150) return '中型 · 建议前后排 & 过道预留';
  return '大型 · 建议联系我们单独协调';
}
